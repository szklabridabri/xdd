class StorageService {
    constructor() {
        this.videos = []; // Array to hold video data
    }

    // Method to upload a video
    uploadVideo(video) {
        this.videos.push(video);
        return video; // Return the uploaded video
    }

    // Method to retrieve a video by ID
    getVideoById(videoId) {
        return this.videos.find(video => video.id === videoId);
    }

    // Method to retrieve all videos
    getAllVideos() {
        return this.videos;
    }

    // Method to delete a video by ID
    deleteVideo(videoId) {
        const index = this.videos.findIndex(video => video.id === videoId);
        if (index !== -1) {
            return this.videos.splice(index, 1)[0]; // Remove and return the deleted video
        }
        return null; // Return null if video not found
    }
}

module.exports = new StorageService();