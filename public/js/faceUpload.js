// Face Upload and Processing System
class FaceUploadManager {
  constructor() {
    this.faces = {
      mario: null,
      pauline: null,
      kong: null
    };

    this.setupUploadHandlers();
  }

  setupUploadHandlers() {
    // Mario upload
    const marioInput = document.getElementById('mario-upload');
    const marioPreview = document.getElementById('mario-preview');

    marioInput.addEventListener('change', (e) => {
      this.handleFileUpload(e, 'mario', marioPreview);
    });

    // Pauline upload
    const paulineInput = document.getElementById('pauline-upload');
    const paulinePreview = document.getElementById('pauline-preview');

    paulineInput.addEventListener('change', (e) => {
      this.handleFileUpload(e, 'pauline', paulinePreview);
    });

    // Kong upload
    const kongInput = document.getElementById('kong-upload');
    const kongPreview = document.getElementById('kong-preview');

    kongInput.addEventListener('change', (e) => {
      this.handleFileUpload(e, 'kong', kongPreview);
    });
  }

  handleFileUpload(event, character, previewElement) {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file!');
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // Process and resize the image
        const processedImage = this.processImage(img, 128, 128);

        // Store the processed image
        this.faces[character] = processedImage;

        // Update preview
        previewElement.innerHTML = `<img src="${processedImage.src}" alt="${character}">`;

        console.log(`${character} face uploaded and processed`);
      };
      img.src = e.target.result;
    };

    reader.readAsDataURL(file);
  }

  processImage(img, width, height) {
    // Create a canvas to resize and process the image
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    // Calculate crop dimensions to make it square (for face)
    const size = Math.min(img.width, img.height);
    const x = (img.width - size) / 2;
    const y = (img.height - size) / 2;

    // Draw the cropped and resized image
    ctx.drawImage(img, x, y, size, size, 0, 0, width, height);

    // Apply some processing for better arcade look
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;

    // Increase contrast and saturation for arcade feel
    for (let i = 0; i < data.length; i += 4) {
      // Increase contrast
      data[i] = ((data[i] - 128) * 1.3) + 128;     // R
      data[i + 1] = ((data[i + 1] - 128) * 1.3) + 128; // G
      data[i + 2] = ((data[i + 2] - 128) * 1.3) + 128; // B
    }

    ctx.putImageData(imageData, 0, 0);

    // Convert to image
    const processedImg = new Image();
    processedImg.src = canvas.toDataURL();

    return processedImg;
  }

  getFaceTexture(character) {
    return this.faces[character];
  }

  hasFace(character) {
    return this.faces[character] !== null;
  }

  createDefaultFace(character, color) {
    // Create a simple default face if no image uploaded
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    // Background
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 128, 128);

    // Simple face
    ctx.fillStyle = '#000';

    // Eyes
    ctx.beginPath();
    ctx.arc(40, 50, 10, 0, Math.PI * 2);
    ctx.arc(88, 50, 10, 0, Math.PI * 2);
    ctx.fill();

    // Mouth
    ctx.beginPath();
    ctx.arc(64, 64, 30, 0, Math.PI);
    ctx.stroke();

    const img = new Image();
    img.src = canvas.toDataURL();

    return img;
  }

  ensureAllFaces() {
    // Create default faces for any missing uploads
    if (!this.faces.mario) {
      this.faces.mario = this.createDefaultFace('mario', '#FF0000');
    }
    if (!this.faces.pauline) {
      this.faces.pauline = this.createDefaultFace('pauline', '#FF69B4');
    }
    if (!this.faces.kong) {
      this.faces.kong = this.createDefaultFace('kong', '#8B4513');
    }
  }

  getAllFaces() {
    return this.faces;
  }
}

// Global instance
const faceManager = new FaceUploadManager();
