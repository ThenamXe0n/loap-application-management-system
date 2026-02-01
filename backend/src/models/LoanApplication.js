import mongoose from "mongoose";

const loanSchema = new mongoose.Schema(
  {
    applicantName: { type: String, required: true },
    applicantEmail: { type: String, required: true },
    phone: { type: String, required: true },

    loanAmount: { type: Number, required: true },
    purpose: String,
    employmentType: String,
    monthlyIncome: Number,

    cibilScore: Number,

    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED"],
      default: "PENDING"
    },

    documents: [
      {
        name: String,
        url: String
      }
    ],

    agent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    adminRemarks: String,
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

export default mongoose.model("LoanApplication", loanSchema);
