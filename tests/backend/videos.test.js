const request = require('supertest');
const app = require('../../backend/app'); // Adjust the path as necessary
const Video = require('../../backend/models/video.model'); // Adjust the path as necessary

describe('Video API', () => {
    beforeEach(async () => {
        await Video.deleteMany({});
    });

    it('should publish a new video', async () => {
        const res = await request(app)
            .post('/api/videos')
            .send({
                title: 'Test Video',
                description: 'This is a test video.',
                url: 'http://example.com/test-video.mp4',
                userId: '12345'
            });

        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('video');
        expect(res.body.video.title).toBe('Test Video');
    });

    it('should like a video', async () => {
        const video = new Video({
            title: 'Test Video',
            description: 'This is a test video.',
            url: 'http://example.com/test-video.mp4',
            userId: '12345'
        });
        await video.save();

        const res = await request(app)
            .post(`/api/videos/${video._id}/like`)
            .send({ userId: '67890' });

        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('likes');
        expect(res.body.likes).toContain('67890');
    });

    it('should get a video by ID', async () => {
        const video = new Video({
            title: 'Test Video',
            description: 'This is a test video.',
            url: 'http://example.com/test-video.mp4',
            userId: '12345'
        });
        await video.save();

        const res = await request(app).get(`/api/videos/${video._id}`);

        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('video');
        expect(res.body.video.title).toBe('Test Video');
    });

    it('should return 404 for non-existing video', async () => {
        const res = await request(app).get('/api/videos/invalidId');

        expect(res.statusCode).toEqual(404);
    });
});