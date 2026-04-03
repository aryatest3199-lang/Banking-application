const User = require('./user.model');
const cloudinary = require("../../config/cloudinary");



// GET all users
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    next(err);
  }
};


// Upload the file to cloudinary

const uploadToCloudinary = (file, folder = "users") => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder },
      (error, result) => {
        if (error) {
          console.log("Cloudinary Error:", error);
          reject(error);
        } else {
          resolve(result.secure_url);
        }
      }
    );

    stream.end(file.buffer);
  });
};




const createUser = async (req, res) => {
  try {
    console.log("Body:", req.body);
    console.log("Files:", req.files);

    const files = req.files || {};
    console.log("FILES KEYS:", Object.keys(files));

    const documents = {};

    // ✅ upload files
    if (files.profilePic) {
      documents.profilePic = await uploadToCloudinary(files.profilePic[0], "users/profile");
    }

    if (files.aadhaarFile) {
      documents.aadhaarFile = await uploadToCloudinary(files.aadhaarFile[0], "users/aadhaar");
    }

    if (files.panFile) {
      documents.panFile = await uploadToCloudinary(files.panFile[0], "users/pan");
    }

    if (files.signature) {
      documents.signature = await uploadToCloudinary(files.signature[0], "users/signature");
    }

    if (files.addressProof) {
      documents.addressProof = await uploadToCloudinary(files.addressProof[0], "users/address");
    }

    // ✅ parse nested
    const parsedBody = { ...req.body };

    ['currentAddress', 'permanentAddress', 'bankDetails', 'employment', 'nominee']
      .forEach(field => {
        if (parsedBody[field]) {
          parsedBody[field] = JSON.parse(parsedBody[field]);
        }
      });

    const user = await User.create({
      ...parsedBody,
      documents
    });

    res.status(201).json(user);

  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};






const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// LOGIN USER
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    let isMatch = false;

    // detect hash
    const isHashed = user.password?.startsWith('$2');
    console.log("isHashed", isHashed)

    // ✅ STEP 1: VALIDATE PASSWORD
    if (isHashed) {
      console.log("Comparing hashed password", password, user.password);
      isMatch = await bcrypt.compare(password, user.password);
      console.log("isMatch", isMatch)

    } else {
      isMatch = password === user.password;

      // console.log("isMatch", isMatch)
      // 🔥 upgrade to hash
      if (isMatch) {
        user.password = await bcrypt.hash(password, 10);
        await user.save();
      }
    }



    // ❌ WRONG PASSWORD
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // ✅ STEP 2: GENERATE TOKEN (AFTER VALIDATION)
    const token = jwt.sign(
      { id: user._id, role: user.role },
      "SECRET_KEY",
      { expiresIn: "1d" }
    );

    // ✅ REMOVE PASSWORD
    const userObj = user.toObject();
    delete userObj.password;

    // ✅ FINAL RESPONSE
    res.json({
      message: "Login successful",
      token,
      user: userObj
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};


module.exports = {
  getUsers,
  createUser,
  loginUser
};
