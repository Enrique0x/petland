/**
 * Seed Script
 * Populates the database with sample categories, users, and questions.
 * Usage: npm run seed
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Category = require('./models/Category');
const Question = require('./models/Question');

const connectDB = require('./config/db');

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Question.deleteMany({});

    console.log('Cleared existing data...');

    // Create sample users
    const users = await User.create([
      { username: 'petlover42', password: 'Password1', agreedToTerms: true },
      { username: 'dogmom', password: 'Password2', agreedToTerms: true },
      { username: 'catwhisperer', password: 'Password3', agreedToTerms: true },
      { username: 'birdwatcher', password: 'Password4', agreedToTerms: true },
      { username: 'demo', password: 'Demo1234', agreedToTerms: true },
    ]);

    console.log('Created sample users...');

    // Create categories
    const categories = await Category.create([
      { name: 'Dogs', description: 'Everything about our canine companions', icon: '🐕' },
      { name: 'Cats', description: 'All things feline', icon: '🐈' },
      { name: 'Birds', description: 'Feathered friends and avian care', icon: '🐦' },
      { name: 'Fish', description: 'Aquatic pets and aquarium tips', icon: '🐠' },
      { name: 'Reptiles', description: 'Scaly friends and terrarium advice', icon: '🦎' },
    ]);

    console.log('Created categories...');

    // Create sample questions with answers
    const questions = await Question.create([
      {
        title: 'What is the best food for a Golden Retriever puppy?',
        body: 'I just adopted a 3-month-old Golden Retriever and I want to make sure I feed him the best food possible. Any recommendations for high-quality puppy food brands?',
        category: categories[0]._id,
        author: users[0]._id,
        answers: [
          { body: 'Royal Canin has a breed-specific formula for Golden Retrievers that is great! It supports their joints and coat.', author: users[1]._id },
          { body: 'I would recommend Blue Buffalo Life Protection Formula. It has real chicken and is grain-inclusive which is great for puppies.', author: users[2]._id },
        ],
      },
      {
        title: 'How often should I walk my Labrador?',
        body: 'I have a 2-year-old Labrador who seems to have endless energy. How many times a day should I walk him, and for how long?',
        category: categories[0]._id,
        author: users[1]._id,
        answers: [
          { body: 'Labs need at least 1-2 hours of exercise daily. I split it into two walks of 30-45 minutes plus some play time.', author: users[0]._id },
        ],
      },
      {
        title: 'My cat keeps scratching the furniture. Help!',
        body: 'My 1-year-old tabby is destroying my couch. I have tried spraying citrus but nothing works. What are some effective solutions?',
        category: categories[1]._id,
        author: users[2]._id,
        answers: [
          { body: 'Get a tall, sturdy scratching post and place it near the furniture she scratches. Cats prefer vertical scratching surfaces.', author: users[0]._id },
          { body: 'Double-sided tape on the furniture works well. Cats hate the sticky feeling. Also try Feliway spray to calm her.', author: users[1]._id },
          { body: 'Nail caps (like Soft Paws) are a humane solution. They are little vinyl covers that go over the claws.', author: users[3]._id },
        ],
      },
      {
        title: 'Indoor vs outdoor cats - which is better?',
        body: 'I am debating whether to let my cat go outside. What are the pros and cons of each?',
        category: categories[1]._id,
        author: users[0]._id,
        answers: [
          { body: 'Indoor cats live longer on average (15-20 years vs 2-5 for outdoor). I keep mine indoor with a catio for fresh air.', author: users[2]._id },
        ],
      },
      {
        title: 'Best beginner bird for a first-time owner?',
        body: 'I have never owned a bird before but I am very interested. Which species is best for beginners?',
        category: categories[2]._id,
        author: users[3]._id,
        answers: [
          { body: 'Budgies (parakeets) are perfect for beginners! They are small, friendly, relatively quiet, and can learn to talk.', author: users[0]._id },
          { body: 'Cockatiels are also great. They are a bit bigger than budgies but very social and love being handled.', author: users[2]._id },
        ],
      },
      {
        title: 'How to set up a tropical fish tank?',
        body: 'I want to start a freshwater tropical fish tank. What size tank should I get and what equipment do I need?',
        category: categories[3]._id,
        author: users[0]._id,
        answers: [
          { body: 'Start with at least a 20-gallon tank. You will need a filter, heater, thermometer, LED light, and water conditioner. Cycle the tank for 4-6 weeks before adding fish!', author: users[3]._id },
        ],
      },
      {
        title: 'Is a leopard gecko a good first reptile?',
        body: 'I am thinking about getting a reptile as a pet. Are leopard geckos easy to care for?',
        category: categories[4]._id,
        author: users[1]._id,
        answers: [
          { body: 'Absolutely! Leopard geckos are one of the best beginner reptiles. They are docile, easy to handle, and have simple care requirements.', author: users[3]._id },
          { body: 'Yes they are great! Just make sure you have a proper heat gradient in the tank (warm side 88-92F, cool side 75F) and feed them gut-loaded crickets or mealworms.', author: users[0]._id },
        ],
      },
    ]);

    console.log('Created sample questions with answers...');
    console.log('\n--- Seed Complete ---');
    console.log(`Users: ${users.length}`);
    console.log(`Categories: ${categories.length}`);
    console.log(`Questions: ${questions.length}`);
    console.log('\nDemo account: username="demo", password="Demo1234"');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();
