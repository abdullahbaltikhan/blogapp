const Tag = require('../models/Tag');
const User = require('../models/User');
const Post = require('../models/Post');
const Profile = require('../models/Profile');


const getAllPost = async(req, res) => {
    try {
        const posts = await Post.find().populate(
            [
                { path: "author", select: "name email" },
                { path: "tags", select: "name" },
              ]
        );
        // console.log(posts)
        res.json(posts)
    } catch (error) {
        res.status(500).send(error.message)
    }
}

const getAllWriters = async(req, res) => {
    try {
        const allwriters = await User.find().populate(
            [
                { path: "posts", select: "title content image" },
                { path: "profile", select: "bio image" },
              ]
        );
        // console.log(posts)
        res.json(allwriters)
    } catch (error) {
        res.status(500).send(error.message)
    }
}

const getAllTags = async(req, res) => {
    try {
        // console.log(req.body);
        const tags = await Tag.find().populate("posts");
        // console.log(posts)
        res.json(tags)
    } catch (error) {
        res.status(500).send(error.message)
    }
}

const getJustTags = async(req, res) => {
    try {
        // console.log(req.body);
        const justTags = await Tag.find();
        // console.log(posts)
        res.json(justTags)
    } catch (error) {
        res.status(500).send(error.message)
    }
}

const getSinglePost = async(req, res) => {
    try {
        const id = req.params.id;

        const singlePost = await Post.findById(id).populate(
            [
                { path: "author", select: "name email" },
                { path: "tags", select: "name" },
              ]
        );
        // console.log(posts)
        res.json(singlePost)
    } catch (error) {
        res.status(500).send(error.message)
    }
}

const getSingleTag = async(req, res) => {
    try {
        const id =  req.params.id;
        // const singleTag = await Tag.findById(id).populate("posts");
        const singleTag = await Tag.findById(id).populate({
            path: 'posts',
            populate: [
                { path: 'author', select: 'name' },  
                { path: 'tags', select: 'name' }  
            ]
        });
        // console.log(posts)
        res.json(singleTag)
    } catch (error) {
        res.status(500).send(error.message)
    }
}

const getSingleUser = async(req, res) => {
    try {
        const id =  req.params.id;
        // const singleuser = await User.findById(id).populate("posts");
        const singleuser = await User.findById(id).populate({
            path:"posts",
            populate: [
                { path: "tags", select: "name" }
            ]
        });
        // console.log(posts)
        res.json(singleuser)
    } catch (error) {
        res.status(500).send(error.message)
    }
}

// all post request

const newtag = async(req, res) => {
    const  { name }   = req.body;        
try {
    let newtag = new Tag({
        name: name
    })
    savetag = await newtag.save()
    res.json(savetag)
} catch (error) {
    res.status(500).send(error.message)
}
}

const newpost = async(req, res) => {    
    
    const  { title, content, tags }   = req.body;
    const filePath = req.file ? req.file.filename : null;
    console.log(filePath);

    try {
        
        let newpost = new Post({
            title: title,
            content: content,            
            image: filePath,            
            author: req.id,
            tags: tags,
        })
        savepost = await newpost.save()

         // 2. Find the user and push the post ID
        const user = await User.findById(req.id);
        if (!user) return res.status(404).json({ message: "User not found" });
        user.posts.push(savepost._id);
        await user.save();

        // 3. Push post into each tag's posts array
        for (let tagId of tags) {
            try {
              await Tag.findByIdAndUpdate(tagId, {
                $addToSet: { posts: savepost._id }
              });
            } catch (err) {
              console.error(`Failed to update tag: ${tagId}`, err);
            }
          }                  

        res.json(savepost)
        
    } catch (error) {
        console.error("ERROR in newpost:", error); // ← Add this
        res.status(500).send(error.message)
    }
}
// /:id/send-request/:targetId 
const sendFriendsReq = async (req, res) => {
    try {
    //   const { id, targetId } = req.params;
      const { id, targetId } = req.body;
        const loggedInUserId = id;
        console.log(req.body);

      if (id === targetId) {
        return res.status(400).json({ error: "You cannot send a request to yourself" });
      }
  
      const sender = await User.findById(id);
      const receiver = await User.findById(targetId);        

      if (!sender || !receiver) return res.status(404).json({ error: "User not found" });
  
      if (sender.friends.includes(targetId)) {
        return res.status(400).json({ error: "You are already friends" });
      }
  
      if (sender.sentRequests.includes(targetId)) {
        return res.status(400).json({ error: "Request already sent" });
      }
  
      sender.sentRequests.push(targetId);
      receiver.receivedRequests.push(id);
  
      await sender.save();
      await receiver.save();
  
      let relation = "add";
      // if (user.receivedRequests.includes(loggedInUserId)) relation = "accept";
      if (sender.sentRequests.includes(loggedInUserId)) relation = "sent";
      // if (user.friends.includes(loggedInUserId)) relation = "friends";

      res.json({ ...sender.toObject(), relation });

      // res.json({ message: "Friend request sent" });

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
// Reject friend request
const removeFriendsReq = async (req, res) => {
    try {
      const { id, senderId } = req.body;

      const receiver = await User.findById(id);
      const sender = await User.findById(senderId);
  
      if (!receiver || !sender) return res.status(404).json({ error: "User not found" });
  
      if (!receiver.receivedRequests.includes(senderId)) {
        return res.status(400).json({ error: "No request from this user" });
      }
  
      // Remove from requests without adding to friends
      receiver.receivedRequests = receiver.receivedRequests.filter(uid => uid.toString() !== senderId);
      sender.sentRequests = sender.sentRequests.filter(uid => uid.toString() !== id);
  
      await receiver.save();
      await sender.save();
  
      res.json({ message: "Friend request rejected" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

// Accept friend request
const acceptFriendsReq = async (req, res) => {
    try {
      const { id, senderId } = req.body;
  
      const receiver = await User.findById(id);
      const sender = await User.findById(senderId);
  
      if (!receiver || !sender) return res.status(404).json({ error: "User not found" });
  
      if (!receiver.receivedRequests.includes(senderId)) {
        return res.status(400).json({ error: "No request from this user" });
      }
  
      // Remove from requests
      receiver.receivedRequests = receiver.receivedRequests.filter(uid => uid.toString() !== senderId);
      sender.sentRequests = sender.sentRequests.filter(uid => uid.toString() !== id);
  
      // Add to friends
      receiver.friends.push(senderId);
      sender.friends.push(id);
  
      await receiver.save();
      await sender.save();
  
      res.json({ message: "Friend request accepted" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

module.exports = {
    getAllPost,
    getAllWriters,
    getAllTags,
    getJustTags,
    getSinglePost,
    getSingleTag,
    getSingleUser,
    newtag,
    newpost,
    sendFriendsReq,
    acceptFriendsReq,
    removeFriendsReq
}
