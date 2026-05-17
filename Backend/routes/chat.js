import express from "express";
import Thread from "../models/Thread.js";
import getOpenAiResponse from "../utils/ai.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/test", protect, async (req, res) => {
  try {
    const thread = new Thread({
      threadId: "abc",
      title: "testing",
      userId: req.user.id
    });

    const response = await thread.save();
    res.send(response);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "failed to save" });
  }
});

router.get("/thread", protect, async (req, res) => {
  try {
    const threads = await Thread.find({ userId: req.user.id }).sort({
      updatedAt: -1
    });

    res.json(threads);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "failed to fetch" });
  }
});

router.get("/thread/:threadId", protect, async (req, res) => {
  const { threadId } = req.params;

  try {
    const thread = await Thread.findOne({
      threadId,
      userId: req.user.id
    });

    if (!thread) {
      return res.status(404).json({ error: "thread not found" });
    }

    res.json(thread.messages);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "failed to fetch particular thread" });
  }
});

router.delete("/thread/:threadId", protect, async (req, res) => {
  const { threadId } = req.params;

  try {
    const deletedThread = await Thread.findOneAndDelete({
      threadId,
      userId: req.user.id
    });

    if (!deletedThread) {
      return res.status(404).json({ error: "thread not found" });
    }

    res.status(200).json({ success: "success" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "failed to delete" });
  }
});

router.post("/chat", protect, async (req, res) => {
  const { threadId, message } = req.body;

  if (!threadId || !message) {
    return res.status(400).json({ error: "missing required field" });
  }

  try {
    let thread = await Thread.findOne({
      threadId,
      userId: req.user.id
    });

    if (!thread) {
      thread = new Thread({
        threadId,
        title: message,
        userId: req.user.id,
        messages: [{ role: "user", content: message }]
      });
    } else {
      thread.messages.push({ role: "user", content: message });
    }

    const assistRes = await getOpenAiResponse(message);

    thread.messages.push({
      role: "assistant",
      content: assistRes
    });

    thread.updatedAt = new Date();

    await thread.save();

    res.json({ reply: assistRes });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "something went wrong" });
  }
});

export default router;