const { Router } = require('express');
const router = Router();  

const { getAllPost, getAllWriters, getAllTags, getSinglePost, getSingleTag, getSingleUser, newtag, newpost, getJustTags, sendFriendsReq, acceptFriendsReq, removeFriendsReq } = require('../controller/WebController');
const { signup, singin } = require('../controller/authController');
const uthUser = require('../middleware/uthUser');
const upload = require('../middleware/File');


// Get all webs
router.get('/', getAllPost)

router.get('/writers', getAllWriters)

router.get('/tags-posts', getAllTags)

router.get('/tagsAll', getJustTags)

router.get('/:id', getSinglePost)

router.get('/tag/:id', getSingleTag)

router.get('/user/:id', getSingleUser)

// router.post('/', upload.single('file'), uthUser, newpost)
router.post('/', upload.single('file'), uthUser, newpost)

router.post('/tag', newtag)

router.post('/send-friend-request', sendFriendsReq)
router.post('/remove-friend-request', removeFriendsReq)
router.post('/accept-friend-request', acceptFriendsReq)

router.post('/register', signup)

router.post('/login', singin)



module.exports = router