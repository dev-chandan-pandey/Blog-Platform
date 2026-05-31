
const Post = require('../models/Post');

exports.createPost = async (req, res, next) => {
    try {
        const { title, content, tags = "" } = req.body;
        const post = new Post({
            title,
            content,
            tags,
            author: req.user._id
        });
        await post.save();
        res.status(201).json(post);
    } catch (error) {
        next(error);
    }
};

exports.getAllPosts = async (req, res, next) => {
    try {
        const { tag } = req.query;
        const query = {};
        if (tag) {
            query.tags = tag;
        }
        const posts = await Post.find(query).populate('author', 'username');
        res.status(200).json(posts);
    } catch (error) {
        next(error);
    }
};

exports.getPostById = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ massage: "Post not found" });
        }
        res.json(post);
    }
    catch (error) {
        next(error);
    }
};

exports.updatePost = async (req, res, next) => {

    try {
        let post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ massage: 'post not found' });
        }

        if (post.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({ massage: 'forbidden : you do not ownn this post' });
        }

        post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(post);
    }
    catch (error) {
        next();
    }
};

exports.deletePost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ massage: "post not found" });

        }
        if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ massage: 'forbidden action ' });
        }
        await post.deleteOne();
        res.status(200).json({ massage: 'post deleted successfully' });
    }
    catch (error) {
        next(error);
    }
};