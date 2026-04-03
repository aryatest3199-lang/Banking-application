const mongoose = require("mongoose");

const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
    // ======================
    // PERSONAL INFORMATION
    // ======================
    firstName: { type: String, trim: true },
    middleName: { type: String, trim: true },
    lastName: { type: String, trim: true },

    dob: { type: Date },
    gender: {
      type: String,
      //  enum: ["Male", "Female", "Other"]
    },
    maritalStatus: {
      type: String,
      // enum: ["Single", "Married"]
    },

    profilePic: String,
    fatherName: String,
    motherName: String,

    // ======================
    // CONTACT INFORMATION
    // ======================
    email: String,

    phone: { type: String },
    alternatePhone: String,

    // ======================
    // ADDRESS
    // ======================
    currentAddress: {
      street: String,
      city: String,
      state: String,
      zip: String,
      country: String,
    },

    permanentAddress: {
      street: String,
      city: String,
      state: String,
      zip: String,
      country: String,
    },

    // ======================
    // KYC DETAILS
    // ======================
    aadhaarNumber: {
      type: String,
      sparse: true,
    },

    panNumber: {
      type: String,
      uppercase: true,
    },

    passportNumber: String,
    voterId: String,
    drivingLicense: String,

    kycStatus: {
      type: String,
      // enum: ["pending", "verified", "rejected"],
      default: "pending",
    },

    // ======================
    // BANK DETAILS
    // ======================
    bankDetails: {
      accountNumber: { type: String },
      ifscCode: { type: String },
      bankName: String,
      branch: String,
      accountType: {
        type: String,
      },
    },

    // ======================
    // EMPLOYMENT / INCOME
    // ======================
    employment: {
      type: {
        type: String,
      },
      companyName: String,
      designation: String,
      salary: String,
      experience: String,
    },

    // ======================
    // NOMINEE DETAILS
    // ======================
    nominee: {
      name: String,
      relation: String,
      phone: String,
      aadhaarNumber: String,
    },

    // ======================
    // ACCOUNT / AUTH
    // ======================
    username: {
      type: String,
    },

    password: {
      type: String,
      // minlength: 6,
    },

    securityQuestion: String,
    securityAnswer: String,

    lastLogin: Date,

    // ======================
    // DOCUMENTS (UPLOAD PATHS)
    // ======================
    documents: {
      aadhaarFile: String,
      panFile: String,
      profilePic: String, // ✅ UPDATED
      signature: String,
      addressProof: String,
    },

    // ======================
    // SYSTEM FIELDS
    // ======================
    role: {
      type: String,
      // enum: ["user", "admin"],
      default: "user",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 10);
});

module.exports = mongoose.model("User", userSchema);
