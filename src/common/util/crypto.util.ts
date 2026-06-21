import crypto from "node:crypto";

export function encryption(plaintext:string) {
    const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(
    "aes-256-cbc",
    Buffer.from("12345678901234567890123456789012"), 
    iv);
  let encrypted = cipher.update(plaintext, "utf8", "hex");
  encrypted += cipher.final("hex");
  return `${iv.toString("hex")}:${encrypted}`;
}

export function decryption(encryptedData:string) {

    const [iv, encryptedValue] = encryptedData.split(":");
    const ivBufferLike = Buffer.from(iv as string, "hex");
  const decipher = crypto.createDecipheriv(
    "aes-256-cbc",
    Buffer.from("12345678901234567890123456789012"), 
    ivBufferLike);
  let decrypted = decipher.update(encryptedValue as string, "hex", "utf8");
  decrypted += decipher.final("utf8");
  return decrypted;
}

 