// Get the file input element
const fileInput = document.getElementById('upload');
const fileInfo = document.getElementById("filename");
// Add a 'change' event listener
fileInput.addEventListener('change', (event) => {
    // The 'event.target.files' property holds the uploaded files
    const files = event.target.files;
    
    // Log the FileList object itself
    console.log('FileList object:', files);
    
    // Check if any files were selected
    if (files.length > 0) {
        // Grab the first file from the list
        const file = files[0];
        // Log the File object and its properties
        console.log('Selected File object:', file);
        console.log('File Name:', file.name);
        console.log('File Size:', file.size, 'bytes');
        console.log('File Type:', file.type);
    } else {
        console.log('No file was selected.');
    }
});