const mongoose = require("mongoose");
const Post = require("../models/Post");
const { createNotification } = require("./notificationService");

const POLL_INTERVAL_MS = Math.max(5000, Number(process.env.INTERNAL_SCHEDULER_INTERVAL_MS) || 15000);
const CLAIM_TIMEOUT_MS = 2 * 60 * 1000;
let timer = null;
let polling = false;

const publishDuePosts = async () => {
  if (polling || mongoose.connection.readyState !== 1) return;
  polling = true;
  try {
    const dueBefore = new Date();
    const expiredClaimBefore = new Date(dueBefore.getTime() - CLAIM_TIMEOUT_MS);

    // The atomic claim prevents two server processes from handling one post at once.
    // A stale claim can be recovered after a crash/restart.
    for (let handled = 0; handled < 50; handled += 1) {
      const claimAt = new Date();
      const post = await Post.findOneAndUpdate({
        publishingType: "internal",
        $and: [
          { $or: [{ bufferPostIds: { $size: 0 } }, { bufferPostIds: { $exists: false } }] },
          { $or: [
            { status: "scheduled", $or: [{ processingAt: null }, { processingAt: { $lt: expiredClaimBefore } }] },
            { status: "publishing", processingAt: { $lt: expiredClaimBefore } },
          ] },
        ],
        scheduledAt: { $lte: dueBefore },
      }, { $set: { status: "publishing", processingAt: claimAt } }, {
        returnDocument: "after",
        sort: { scheduledAt: 1 },
      });
      if (!post) break;

      try {
        const publishedAt = new Date();
        const completed = await Post.findOneAndUpdate({
          _id: post._id,
          status: "publishing",
          processingAt: claimAt,
          publishingType: "internal",
        }, { $set: { status: "published", publishedAt, processingAt: null, failureReason: null } }, { returnDocument: "after" });

        if (completed) {
          try {
            await createNotification(completed.user, "published", "Post published internally", "Your scheduled post is now marked published in PostOrbit. It was not sent to an external social network.", completed._id);
          } catch (notificationError) {
            console.error("Internal publish notification failed:", notificationError.message);
          }
        }
      } catch (error) {
        // Keep the lease and publishing status. A later poll will reclaim it safely.
        console.error(`Internal scheduler could not complete post ${post._id}:`, error.message);
        break;
      }
    }
  } catch (error) {
    console.error("Internal scheduler poll failed:", error.message);
  } finally {
    polling = false;
  }
};

const startInternalScheduler = () => {
  if (timer) return;
  publishDuePosts();
  timer = setInterval(publishDuePosts, POLL_INTERVAL_MS);
  timer.unref?.();
  console.log(`Internal post scheduler started (polling every ${Math.round(POLL_INTERVAL_MS / 1000)} seconds)`);
};

module.exports = { startInternalScheduler, publishDuePosts };
