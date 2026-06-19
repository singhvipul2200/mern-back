const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema(
  {
    actorId: { type: mongoose.Schema.Types.ObjectId, required: true },
    actorType: {
      type: String,
      enum: ["SuperAdmin", "SubAdmin"],
      required: true,
    },
    action: { type: String, required: true },
    module: { type: String, required: true },
    targetId: { type: mongoose.Schema.Types.ObjectId },
    details: { type: Object },
  },
  { timestamps: true }
);

module.exports = mongoose.model("AuditLog", auditLogSchema);