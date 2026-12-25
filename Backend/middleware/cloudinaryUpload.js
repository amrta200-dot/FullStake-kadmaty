
import { Readable } from "stream";
import cloudinary from "../config/cloudinary.js";

const cloudinaryUpload = async (req, res, next) => {
    try {
        const files = req.files || (req.file ? [req.file] : []);
        if (files.length === 0) {
            return next();
        }
        const uploadedImages = await Promise.all(
            files.map((file) => {
                return new Promise((resolve, reject) => {
                    const stream = cloudinary.uploader.upload_stream(
                        {
                            folder: "khadamaty",
                            resource_type: "image"
                        },
                        (error, result) => {
                            if (error) return reject(error);
                            resolve(result.secure_url);
                        }
                    );
                    Readable.from(file.buffer).pipe(stream);
                });
            })
        );
        req.images = uploadedImages;
        if (req.file) {
            req.file.url = uploadedImages[0];
        }
        next();
    } catch (error) {
        return res.status(500).json({
            message: "Image upload failed"
        });
    }
};

export default cloudinaryUpload;
