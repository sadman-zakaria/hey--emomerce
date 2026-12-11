//#region node_modules/.nitro/vite/services/ssr/assets/images-COARmJwB.js
async function compressImage(file, maxSize = 1600, quality = .82) {
	if (!file.type.startsWith("image/")) throw new Error("Please choose an image file.");
	if (file.size > 12582912) throw new Error("Image is too large. Choose a file under 12 MB.");
	const bitmap = await createImageBitmap(file);
	const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
	const width = Math.max(1, Math.round(bitmap.width * scale));
	const height = Math.max(1, Math.round(bitmap.height * scale));
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const context = canvas.getContext("2d");
	if (!context) throw new Error("Could not prepare the image.");
	context.fillStyle = "#ffffff";
	context.fillRect(0, 0, width, height);
	context.drawImage(bitmap, 0, 0, width, height);
	bitmap.close?.();
	return canvas.toDataURL("image/jpeg", quality);
}
function formatBytes(bytes) {
	if (!bytes) return "0 B";
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
	return `${(bytes / 1048576).toFixed(1)} MB`;
}
//#endregion
export { formatBytes as n, compressImage as t };
