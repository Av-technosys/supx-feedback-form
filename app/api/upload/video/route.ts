import { NextRequest, NextResponse } from "next/server";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { REGION, BUCKET_NAME, ACCESS_KEY, SECRET_ACCESS_KEY } from "@/env";
import { v4 as uuidv4 } from "uuid";

// Initialize S3 Client
const s3 = new S3Client({
    region: REGION,
    credentials: {
        accessKeyId: ACCESS_KEY,
        secretAccessKey: SECRET_ACCESS_KEY,
    },
});

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get("video") as File;

        if (!file) {
            return NextResponse.json({ error: "No video file found" }, { status: 400 });
        }

        // Convert file to buffer
        const buffer = Buffer.from(await file.arrayBuffer());
        const fileName = `feedbacks/${uuidv4()}-${file.name}`;

        // Upload to S3
        const command = new PutObjectCommand({
            Bucket: BUCKET_NAME,
            Key: fileName,
            Body: buffer,
            ContentType: file.type,
        });

        await s3.send(command);

        // Generate the S3 URL
        const videoUrl = `https://${BUCKET_NAME}.s3.${REGION}.amazonaws.com/${fileName}`;

        return NextResponse.json({ success: true, url: videoUrl }, { status: 200 });
    } catch (error) {
        console.error("Error uploading to S3:", error);
        return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    }
}
