import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "VendorProfile",
      required: true,
      index: true,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    priceType: {
      type: String,
      enum: ["fixed", "hourly", "starting_from"],
      default: "fixed",
    },

    estimatedDuration: {
      type: Number,
      min: 1,
      default: null,
    },

    images: {
      type: [String],
      default: [],
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

serviceSchema.index({
  category: 1,
  isActive: 1,
  price: 1,
});

serviceSchema.index({
  vendor: 1,
  isActive: 1,
});

serviceSchema.index({
  title: "text",
  description: "text",
});

const Service = mongoose.model("Service", serviceSchema);

export default Service;