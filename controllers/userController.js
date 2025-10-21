class UserController {
    constructor(userService) {
        this.userService = userService;
    }

    async createUser(req, res) {
        try {
            const userData = req.body;
            const newUser = await this.userService.createUser(userData);
            res.status(201).json(newUser);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async getUserVideos(req, res) {
        try {
            const userId = req.params.id;
            const videos = await this.userService.getUserVideos(userId);
            res.status(200).json(videos);
        } catch (error) {
            res.status(404).json({ message: error.message });
        }
    }
}

export default UserController;