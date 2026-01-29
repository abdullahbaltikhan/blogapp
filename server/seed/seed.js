const mongoose = require("mongoose");
const { faker } = require("@faker-js/faker");

const User = require("../models/User");
const Post = require("../models/Post");
const Tag = require("../models/Tag");
const Profile = require("../models/Profile");

async function seed() {
  await mongoose.connect("mongodb://localhost:27017/seederapp");

//   Clear existing data
  await User.deleteMany();
  await Post.deleteMany();
  await Tag.deleteMany();
  await Profile.deleteMany();

  // Create 5 tags
  const tagNames = ["Technology", "Health", "Finance", "Travel", "Food"];
  const tags = [];

  for (let name of tagNames) {
    const tag = new Tag({ name });
    await tag.save();
    tags.push(tag);
  }
  
  console.log("✅ Tags Created:", tags.map((t) => t.name));
  // Create one user
  const user = new User({
    name: faker.name.fullName(),
    email: faker.internet.email(),
  });

  await user.save();

  // console.log("✅ User created:", user);

  // Create profile linked to this user
  const profile = new Profile({
    bio: faker.lorem.sentence(),
    image: faker.image.avatar(),
    user: user._id, // 👈 Link to user
  });
  await profile.save();


  // Link profile back to user
    user.profile = profile._id;
    await user.save();

    // Create 5 posts for that user
  const posts = [];

  for (let i = 0; i < 5; i++) {

    // const randomTags = faker.helpers.arrayElements(tags, faker.number.int({ min: 2, max: 3 }));
    const selectedTags = faker.helpers.arrayElements(tags, faker.number.int({ min: 2, max: 3 }));

    // ✅ Create the post
    const post = new Post({
        title: faker.lorem.sentence(),
        content: faker.lorem.paragraphs(2),
        image: faker.image.url(),
        author: user._id,
        tags: selectedTags.map((t) => t._id), // only 2–3 tag references
    });

    await post.save();


    // Add post to user
    user.posts.push(post._id);
    await user.save();

    // ✅ Link post back to those tags
    for (let tag of selectedTags) {
        tag.posts.push(post._id);
        await tag.save();
    }


    // posts.push(
    //   new Post({
    //     title: faker.lorem.sentence(),
    //     content: faker.lorem.paragraphs(2),
    //     image: faker.image.url(),
    //     tags: selectedTags.map((t) => t._id),
    //     author: user._id,
    //   })
    // );




  }

  await Post.insertMany(posts);

//   console.log("✅ Posts created:", posts.length);

  mongoose.disconnect();
}

seed();
