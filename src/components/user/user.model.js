import { Schema, Types, model } from "mongoose";
import bcrypt from "bcrypt";
import crypto from "crypto";

const schema = new Schema(
    {
    name: {
        type: String,
        required: [true, "user name required"],
        trim: true,
        minlength: [2, "too short user name"],
    },
    email: {
        type: String,
        required: [true, "email required"],
        trim: true,
        unique: [true, "email must be unique"],
    },
    phone: {
        type: String,
        required: [true, "phone required"],
    },
    password: {
        type: String,
        required: [true, "password required"],
        minlength: [6, "minlength 6 characters"],
    },
    passwordChangedAt: Date,
    passwordResetToken: String,
    passwordResetExpires: Date,
    profileImage: {
        type: String,
    },
    role: {
        type: String,
        enum: ["admin", "user"],
        default: "user",
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    wishlist:[{type:Types.ObjectId,ref:'product'}],
    addresses:[{
        name:String,
        street:String,
        city:String,
        phone:String
    }]
    },
    { timestamps: true }
);

// قبل save → يعمل hash للباسورد
schema.pre("save", async function () {
    if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, Number(process.env.ROUND));
    }
});

// قبل update → يعمل hash للباسورد الجديد
schema.pre("findOneAndUpdate", async function () {
    if (this._update.password) {
    this._update.password = await bcrypt.hash(
        this._update.password,
        Number(process.env.ROUND)
    );
    }
});

// generate reset token method
schema.methods.createPasswordResetToken = function () {
    const resetToken = crypto.randomBytes(32).toString("hex");
    this.passwordResetToken = crypto
    .createHash("sha256") 
    .update(resetToken)
    .digest("hex");
  this.passwordResetExpires = Date.now() + 10 * 60 * 1000;
    return resetToken;
};

export default model("user", schema);
