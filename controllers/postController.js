
const Post = require('../model/Post');

exports.createPost = async (req, res, next) => {
    try {
        const { title, content,tags=""} = req.body;  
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

exports.getPosts = async (req, res, next) => {  
    try{
    const {tag} = req.query;
    const query = {};
    if(tag){
        query.tags = tag;
    }
    const posts = await Post.find(query).populate('author', 'username');
    res.status(200).json(posts);    
    }catch(error){
     next(error);
    }
};

exports.getPostById =async (req,res,next)=>{
    try{
        const post = await Post.findById(req.params.id);
        if(!post){
            return res.status(404).json({massage:"Post not found"});
                }
        res.json(post);
    }
    catch(error){
        next(error);
    }
};

exports.updatePost = async(req,res,next)=>{

     try{
        
     }
     catch(error){
        next();
     }
};