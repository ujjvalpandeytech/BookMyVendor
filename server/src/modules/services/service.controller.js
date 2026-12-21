import {
  createService,
  updateService,
  deleteService,
  getMyServices,
  getPublicServices,
  getServiceById,
} from "./service.service.js";

import { asyncHandler } from "../../utils/asyncHandler.js";

export const addService = asyncHandler(async (req, res) => {
  const service = await createService(
    req.user._id,
    req.validatedBody
  );

  res.status(201).json({
    success: true,
    message: "Service created successfully",
    data: { service },
  });
});

export const editService = asyncHandler(async (req, res) => {
  const service = await updateService(
    req.user._id,
    req.params.id,
    req.validatedBody
  );

  res.status(200).json({
    success: true,
    message: "Service updated successfully",
    data: { service },
  });
});

export const removeService = asyncHandler(async (req, res) => {
  const service = await deleteService(
    req.user._id,
    req.params.id
  );

  res.status(200).json({
    success: true,
    message: "Service deactivated successfully",
    data: { service },
  });
});

export const myServices = asyncHandler(async (req, res) => {
  const result = await getMyServices(req.user._id, req.query);

  res.status(200).json({
    success: true,
    data: result,
  });
});

export const serviceDirectory = asyncHandler(async (req, res) => {
  const result = await getPublicServices(req.validatedQuery);

  res.status(200).json({
    success: true,
    data: result,
  });
});

export const serviceDetails = asyncHandler(async (req, res) => {
  const service = await getServiceById(req.params.id);

  res.status(200).json({
    success: true,
    data: { service },
  });
});