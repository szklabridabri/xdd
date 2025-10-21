document.addEventListener('DOMContentLoaded', () => {
    const videoContainer = document.getElementById('video-container');
    const likeButton = document.getElementById('like-button');
    const commentForm = document.getElementById('comment-form');
    const commentInput = document.getElementById('comment-input');
    const commentsList = document.getElementById('comments-list');

    // Fetch videos and display them
    function fetchVideos() {
        fetch('/api/videos')
            .then(response => response.json())
            .then(videos => {
                videos.forEach(video => {
                    const videoCard = createVideoCard(video);
                    videoContainer.appendChild(videoCard);
                });
            })
            .catch(error => console.error('Error fetching videos:', error));
    }

    // Create a video card element
    function createVideoCard(video) {
        const card = document.createElement('div');
        card.className = 'video-card';
        card.innerHTML = `
            <h3>${video.title}</h3>
            <video src="${video.url}" controls></video>
            <p>${video.likes} Likes</p>
            <button class="like-button" data-id="${video.id}">Like</button>
        `;
        card.querySelector('.like-button').addEventListener('click', () => likeVideo(video.id));
        return card;
    }

    // Handle liking a video
    function likeVideo(videoId) {
        fetch(`/api/videos/${videoId}/like`, { method: 'POST' })
            .then(response => response.json())
            .then(data => {
                alert('Video liked!');
                // Update the likes count
                const videoCard = document.querySelector(`.like-button[data-id="${videoId}"]`).parentElement;
                videoCard.querySelector('p').innerText = `${data.likes} Likes`;
            })
            .catch(error => console.error('Error liking video:', error));
    }

    // Handle comment submission
    commentForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const comment = commentInput.value;
        const videoId = commentForm.dataset.videoId;

        fetch(`/api/videos/${videoId}/comments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ comment })
        })
        .then(response => response.json())
        .then(data => {
            displayComment(data.comment);
            commentInput.value = '';
        })
        .catch(error => console.error('Error submitting comment:', error));
    });

    // Display a new comment
    function displayComment(comment) {
        const commentItem = document.createElement('li');
        commentItem.innerText = comment;
        commentsList.appendChild(commentItem);
    }

    // Initial fetch of videos
    fetchVideos();
});