import mongoose from 'mongoose';
import User from './src/models/User.js';
import Book from './src/models/Book.js';
import Transaction from './src/models/Transaction.js';
import dotenv from 'dotenv';

dotenv.config();

// Sample book data with categories
const bookCategories = {
  'Fiction': [
    { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '9780743273565', barcode_id: 'FICT-001' },
    { title: 'To Kill a Mockingbird', author: 'Harper Lee', isbn: '9780061120084', barcode_id: 'FICT-002' },
    { title: '1984', author: 'George Orwell', isbn: '9780451524935', barcode_id: 'FICT-003' },
    { title: 'Pride and Prejudice', author: 'Jane Austen', isbn: '9780141439518', barcode_id: 'FICT-004' },
    { title: 'The Catcher in the Rye', author: 'J.D. Salinger', isbn: '9780316769174', barcode_id: 'FICT-005' },
    { title: 'Jane Eyre', author: 'Charlotte Brontë', isbn: '9780141441146', barcode_id: 'FICT-006' },
    { title: 'Wuthering Heights', author: 'Emily Brontë', isbn: '9780141439556', barcode_id: 'FICT-007' },
    { title: 'The Hobbit', author: 'J.R.R. Tolkien', isbn: '9780547928227', barcode_id: 'FICT-008' },
    { title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', isbn: '9780544003415', barcode_id: 'FICT-009' },
    { title: 'Harry Potter and the Philosopher\'s Stone', author: 'J.K. Rowling', isbn: '9780747532699', barcode_id: 'FICT-010' },
    { title: 'The Chronicles of Narnia', author: 'C.S. Lewis', isbn: '9780007115389', barcode_id: 'FICT-011' },
    { title: 'Moby Dick', author: 'Herman Melville', isbn: '9780142437247', barcode_id: 'FICT-012' },
    { title: 'The Picture of Dorian Gray', author: 'Oscar Wilde', isbn: '9780141442495', barcode_id: 'FICT-013' },
    { title: 'Frankenstein', author: 'Mary Shelley', isbn: '9780141439471', barcode_id: 'FICT-014' },
    { title: 'Dracula', author: 'Bram Stoker', isbn: '9780141439846', barcode_id: 'FICT-015' },
  ],
  'Science': [
    { title: 'A Brief History of Time', author: 'Stephen Hawking', isbn: '9780553380163', barcode_id: 'SCI-001' },
    { title: 'The Selfish Gene', author: 'Richard Dawkins', isbn: '9780199291151', barcode_id: 'SCI-002' },
    { title: 'Cosmos', author: 'Carl Sagan', isbn: '9780394501857', barcode_id: 'SCI-003' },
    { title: 'The Elegant Universe', author: 'Brian Greene', isbn: '9780393046884', barcode_id: 'SCI-004' },
    { title: 'Sapiens', author: 'Yuval Noah Harari', isbn: '9780062316097', barcode_id: 'SCI-005' },
    { title: 'The Immortal Life of Henrietta Lacks', author: 'Rebecca Skloot', isbn: '9780375521805', barcode_id: 'SCI-006' },
    { title: 'Educated', author: 'Tara Westover', isbn: '9780399590504', barcode_id: 'SCI-007' },
    { title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', isbn: '9780374275631', barcode_id: 'SCI-008' },
    { title: 'The God Delusion', author: 'Richard Dawkins', isbn: '9780618918249', barcode_id: 'SCI-009' },
    { title: 'Oxygen: The Molecule That Made the World', author: 'Nick Lane', isbn: '9780192862112', barcode_id: 'SCI-010' },
    { title: 'The Botany of Desire', author: 'Michael Pollan', isbn: '9780375501295', barcode_id: 'SCI-011' },
    { title: 'Silent Spring', author: 'Rachel Carson', isbn: '9780618249060', barcode_id: 'SCI-012' },
    { title: 'The Selfish Molecule', author: 'Dawkins', isbn: '9780192860933', barcode_id: 'SCI-013' },
    { title: 'Life Ascending', author: 'Nick Lane', isbn: '9780393333503', barcode_id: 'SCI-014' },
    { title: 'The Ancestor\'s Tale', author: 'Richard Dawkins', isbn: '9780618005383', barcode_id: 'SCI-015' },
  ],
  'Technology': [
    { title: 'Clean Code', author: 'Robert C. Martin', isbn: '9780132350884', barcode_id: 'TECH-001' },
    { title: 'The Pragmatic Programmer', author: 'Andrew Hunt', isbn: '9780135957059', barcode_id: 'TECH-002' },
    { title: 'Code Complete', author: 'Steve McConnell', isbn: '9780735619678', barcode_id: 'TECH-003' },
    { title: 'Design Patterns', author: 'Gang of Four', isbn: '9780201633610', barcode_id: 'TECH-004' },
    { title: 'The Algorithm Design Manual', author: 'Steven Skiena', isbn: '9781849967204', barcode_id: 'TECH-005' },
    { title: 'Introduction to Algorithms', author: 'CLRS', isbn: '9780262033848', barcode_id: 'TECH-006' },
    { title: 'You Don\'t Know JS', author: 'Kyle Simpson', isbn: '9781491904244', barcode_id: 'TECH-007' },
    { title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', isbn: '9781593275846', barcode_id: 'TECH-008' },
    { title: 'The Mythical Man-Month', author: 'Fred Brooks', isbn: '9780201835959', barcode_id: 'TECH-009' },
    { title: 'Refactoring', author: 'Martin Fowler', isbn: '9780201485677', barcode_id: 'TECH-010' },
    { title: 'Working Effectively with Legacy Code', author: 'Michael Feathers', isbn: '9780131177055', barcode_id: 'TECH-011' },
    { title: 'The Pragmatic Programmer 20th Anniversary', author: 'Hunt & Thomas', isbn: '9780135957066', barcode_id: 'TECH-012' },
    { title: 'Software Engineering at Google', author: 'Titus Winters', isbn: '9780135957073', barcode_id: 'TECH-013' },
    { title: 'Building Microservices', author: 'Sam Newman', isbn: '9781491950340', barcode_id: 'TECH-014' },
    { title: 'Domain-Driven Design', author: 'Eric Evans', isbn: '9780321125675', barcode_id: 'TECH-015' },
  ],
  'Business': [
    { title: 'Good to Great', author: 'Jim Collins', isbn: '9780066620992', barcode_id: 'BUS-001' },
    { title: 'The Lean Startup', author: 'Eric Ries', isbn: '9780307887894', barcode_id: 'BUS-002' },
    { title: 'Zero to One', author: 'Peter Thiel', isbn: '9780804139298', barcode_id: 'BUS-003' },
    { title: 'The E-Myth Revisited', author: 'Michael Gerber', isbn: '9780061914172', barcode_id: 'BUS-004' },
    { title: 'Crushing It!', author: 'Gary Vaynerchuk', isbn: '9780061914172', barcode_id: 'BUS-005' },
    { title: 'The 4-Hour Work Week', author: 'Tim Ferriss', isbn: '9780307465351', barcode_id: 'BUS-006' },
    { title: 'Atomic Habits', author: 'James Clear', isbn: '9780735211292', barcode_id: 'BUS-007' },
    { title: 'Start with Why', author: 'Simon Sinek', isbn: '9781591846444', barcode_id: 'BUS-008' },
    { title: 'The 7 Habits of Highly Effective People', author: 'Stephen Covey', isbn: '9780743269513', barcode_id: 'BUS-009' },
    { title: 'Outliers', author: 'Malcolm Gladwell', isbn: '9780316017923', barcode_id: 'BUS-010' },
    { title: 'Tipping Point', author: 'Malcolm Gladwell', isbn: '9780316346627', barcode_id: 'BUS-011' },
    { title: 'The Innovators', author: 'Walter Isaacson', isbn: '9781451648539', barcode_id: 'BUS-012' },
    { title: 'Shoe Dog', author: 'Phil Knight', isbn: '9781501135910', barcode_id: 'BUS-013' },
    { title: 'Principles', author: 'Ray Dalio', isbn: '9781501073556', barcode_id: 'BUS-014' },
    { title: 'The Hard Thing About Hard Things', author: 'Ben Horowitz', isbn: '9780062273208', barcode_id: 'BUS-015' },
  ],
  'Self-Help': [
    { title: 'Man\'s Search for Meaning', author: 'Viktor Frankl', isbn: '9780807014295', barcode_id: 'SH-001' },
    { title: 'How to Win Friends and Influence People', author: 'Dale Carnegie', isbn: '9780671027032', barcode_id: 'SH-002' },
    { title: 'Daring Greatly', author: 'Brené Brown', isbn: '9781585429233', barcode_id: 'SH-003' },
    { title: 'The Power of Now', author: 'Eckhart Tolle', isbn: '9781577314806', barcode_id: 'SH-004' },
    { title: 'Life is What You Make It', author: 'Peter Buffett', isbn: '9780307272935', barcode_id: 'SH-005' },
    { title: 'The Four Agreements', author: 'Don Miguel Ruiz', isbn: '9780878975631', barcode_id: 'SH-006' },
    { title: 'Feel the Fear and Do It Anyway', author: 'Susan Jeffers', isbn: '9780345487421', barcode_id: 'SH-007' },
    { title: 'You Are a Badass', author: 'Jen Sincero', isbn: '9780762447701', barcode_id: 'SH-008' },
    { title: 'Awaken the Giant Within', author: 'Tony Robbins', isbn: '9780671791544', barcode_id: 'SH-009' },
    { title: 'The Subtle Art of Not Giving a Fuck', author: 'Mark Manson', isbn: '9780062457738', barcode_id: 'SH-010' },
    { title: 'Mindset', author: 'Carol S. Dweck', isbn: '9780345472328', barcode_id: 'SH-011' },
    { title: 'Emotional Intelligence', author: 'Daniel Goleman', isbn: '9780553383713', barcode_id: 'SH-012' },
    { title: 'The 12-Week Year', author: 'Brian Moran', isbn: '9780989876407', barcode_id: 'SH-013' },
    { title: 'Deep Work', author: 'Cal Newport', isbn: '9780316257305', barcode_id: 'SH-014' },
    { title: 'Essentialism', author: 'Greg McKeown', isbn: '9780804137522', barcode_id: 'SH-015' },
  ],
  'History': [
    { title: 'A Brief History of Humankind', author: 'Yuval Noah Harari', isbn: '9780062316097', barcode_id: 'HIS-001' },
    { title: 'The History of Ancient Rome', author: 'Michael Rostovtzeff', isbn: '9780195067971', barcode_id: 'HIS-002' },
    { title: '1491', author: 'Charles C. Mann', isbn: '9780307277909', barcode_id: 'HIS-003' },
    { title: 'The Fall of the Roman Empire', author: 'Bryan Ward-Perkins', isbn: '9780199740741', barcode_id: 'HIS-004' },
    { title: 'All the Light We Cannot See', author: 'Anthony Doerr', isbn: '9781501139239', barcode_id: 'HIS-005' },
    { title: 'The Book Thief', author: 'Markus Zusak', isbn: '9780375842597', barcode_id: 'HIS-006' },
    { title: 'The Nightingale', author: 'Kristin Hannah', isbn: '9781250079892', barcode_id: 'HIS-007' },
    { title: 'Code Breaker', author: 'Jennifer Doudna', isbn: '9781524744694', barcode_id: 'HIS-008' },
    { title: 'The Rise and Fall of the Third Reich', author: 'William Shirer', isbn: '9780671647574', barcode_id: 'HIS-009' },
    { title: 'A History of Western Philosophy', author: 'Bertrand Russell', isbn: '9780671201579', barcode_id: 'HIS-010' },
    { title: 'Napoleon', author: 'Andrew Roberts', isbn: '9780393069471', barcode_id: 'HIS-011' },
    { title: 'The Silk Roads', author: 'Peter Frankopan', isbn: '9780553818253', barcode_id: 'HIS-012' },
    { title: 'Guns, Germs, and Steel', author: 'Jared Diamond', isbn: '9780393317558', barcode_id: 'HIS-013' },
    { title: 'The Enlightenment', author: 'Anthony Pagden', isbn: '9780812966497', barcode_id: 'HIS-014' },
    { title: 'The American Revolution', author: 'Gordon Wood', isbn: '9780679640676', barcode_id: 'HIS-015' },
  ],
  'Art & Design': [
    { title: 'The Story of Paintings', author: 'Mick Manning', isbn: '9780062413529', barcode_id: 'ART-001' },
    { title: 'Understanding Art', author: 'Lois Fichner-Rathus', isbn: '9780132463522', barcode_id: 'ART-002' },
    { title: 'The Art of War', author: 'Sun Tzu', isbn: '9780140455778', barcode_id: 'ART-003' },
    { title: 'Design as Art', author: 'Bruno Munari', isbn: '9780141035597', barcode_id: 'ART-004' },
    { title: 'The Design of Everyday Things', author: 'Don Norman', isbn: '9780465050659', barcode_id: 'ART-005' },
    { title: 'Thinking with Type', author: 'Ellen Lupton', isbn: '9781568989914', barcode_id: 'ART-006' },
    { title: 'Color and Light', author: 'James Gurney', isbn: '9780961320691', barcode_id: 'ART-007' },
    { title: 'Drawing on the Right Side of the Brain', author: 'Betty Edwards', isbn: '9781585429233', barcode_id: 'ART-008' },
    { title: 'The Art Spirit', author: 'Robert Henri', isbn: '9780486411522', barcode_id: 'ART-009' },
    { title: 'Creative Confidence', author: 'David Kelley', isbn: '9780385347630', barcode_id: 'ART-010' },
    { title: 'The Artist\'s Way', author: 'Julia Cameron', isbn: '9780399576669', barcode_id: 'ART-011' },
    { title: 'Steal Like an Artist', author: 'Austin Kleon', isbn: '9780761169253', barcode_id: 'ART-012' },
    { title: 'The Elements of Style', author: 'William Strunk Jr.', isbn: '9780205632664', barcode_id: 'ART-013' },
    { title: 'Show Your Work', author: 'Austin Kleon', isbn: '9780761190844', barcode_id: 'ART-014' },
    { title: 'Graphic Design School', author: 'David Dabner', isbn: '9781609012076', barcode_id: 'ART-015' },
  ],
  'Philosophy': [
    { title: 'The Republic', author: 'Plato', isbn: '9780140449142', barcode_id: 'PHIL-001' },
    { title: 'Critique of Pure Reason', author: 'Immanuel Kant', isbn: '9780140433470', barcode_id: 'PHIL-002' },
    { title: 'Being and Nothingness', author: 'Jean-Paul Sartre', isbn: '9780415289794', barcode_id: 'PHIL-003' },
    { title: 'The Brothers Karamazov', author: 'Fyodor Dostoevsky', isbn: '9780374528379', barcode_id: 'PHIL-004' },
    { title: 'Sophie\'s World', author: 'Jostein Gaarder', isbn: '9780374527921', barcode_id: 'PHIL-005' },
    { title: 'The Apology', author: 'Plato', isbn: '9780140449334', barcode_id: 'PHIL-006' },
    { title: 'Leviathan', author: 'Thomas Hobbes', isbn: '9780140431957', barcode_id: 'PHIL-007' },
    { title: 'A Treatise of Human Nature', author: 'David Hume', isbn: '9780199881154', barcode_id: 'PHIL-008' },
    { title: 'The Phenomenology of Spirit', author: 'G.W.F. Hegel', isbn: '9780199355181', barcode_id: 'PHIL-009' },
    { title: 'Meditations', author: 'Marcus Aurelius', isbn: '9780140449334', barcode_id: 'PHIL-010' },
    { title: 'The Problems of Philosophy', author: 'Bertrand Russell', isbn: '9780199691623', barcode_id: 'PHIL-011' },
    { title: 'Discourse on Method', author: 'René Descartes', isbn: '9780140442250', barcode_id: 'PHIL-012' },
    { title: 'Thus Spoke Zarathustra', author: 'Friedrich Nietzsche', isbn: '9780140449913', barcode_id: 'PHIL-013' },
    { title: 'Beyond Good and Evil', author: 'Friedrich Nietzsche', isbn: '9780140449235', barcode_id: 'PHIL-014' },
    { title: 'The Gay Science', author: 'Friedrich Nietzsche', isbn: '9780374522995', barcode_id: 'PHIL-015' },
  ],
};

// Generate all books
function generateBooks() {
  const books = [];
  
  for (const [category, categoryBooks] of Object.entries(bookCategories)) {
    categoryBooks.forEach((book, index) => {
      books.push({
        ...book,
        description: `An excellent ${category.toLowerCase()} book that every reader should explore.`,
        publisher: 'Publishing House',
        published_year: 2020 + Math.floor(Math.random() * 4),
        category: category,
        total_copies: 3 + Math.floor(Math.random() * 8),
        available_copies: 2 + Math.floor(Math.random() * 6),
      });
    });
  }
  
  return books;
}

// Generate 30 students
function generateStudents() {
  const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emma', 'Robert', 'Olivia', 'James', 'Ava', 
                      'William', 'Isabella', 'Benjamin', 'Sophia', 'Lucas', 'Charlotte', 'Henry', 'Amelia', 'Alexander', 'Mia',
                      'Mason', 'Harper', 'Ethan', 'Evelyn', 'Daniel', 'Abigail', 'Jacob', 'Emily', 'Logan', 'Elizabeth'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
                     'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
                     'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson'];

  const students = [];
  for (let i = 0; i < 30; i++) {
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[i % lastNames.length];
    students.push({
      username: `student${i + 1}`,
      email: `student${i + 1}@library.edu`,
      password: 'password123',
      role: 'STUDENT',
      member_id: `S-${1000 + i + 1}`,
      first_name: firstName,
      last_name: lastName,
      phone: `555-${String(i + 1).padStart(4, '0')}`,
      address: `${100 + i} Main Street, City, State`,
      is_active: true
    });
  }
  return students;
}

// Generate 5 admins (librarians)
function generateAdmins() {
  const admins = [
    {
      username: 'admin1',
      email: 'admin1@library.edu',
      password: 'admin123',
      role: 'TEACHER',
      member_id: 'L-001',
      first_name: 'Alex',
      last_name: 'Johnson',
      phone: '555-1001',
      address: '1 Library Lane, City, State',
      is_active: true
    },
    {
      username: 'admin2',
      email: 'admin2@library.edu',
      password: 'admin123',
      role: 'TEACHER',
      member_id: 'L-002',
      first_name: 'Sarah',
      last_name: 'Williams',
      phone: '555-1002',
      address: '2 Library Lane, City, State',
      is_active: true
    },
    {
      username: 'admin3',
      email: 'admin3@library.edu',
      password: 'admin123',
      role: 'TEACHER',
      member_id: 'L-003',
      first_name: 'Robert',
      last_name: 'Brown',
      phone: '555-1003',
      address: '3 Library Lane, City, State',
      is_active: true
    },
    {
      username: 'admin4',
      email: 'admin4@library.edu',
      password: 'admin123',
      role: 'TEACHER',
      member_id: 'L-004',
      first_name: 'Emily',
      last_name: 'Davis',
      phone: '555-1004',
      address: '4 Library Lane, City, State',
      is_active: true
    },
    {
      username: 'admin5',
      email: 'admin5@library.edu',
      password: 'admin123',
      role: 'TEACHER',
      member_id: 'L-005',
      first_name: 'Michael',
      last_name: 'Martinez',
      phone: '555-1005',
      address: '5 Library Lane, City, State',
      is_active: true
    }
  ];
  return admins;
}

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/libriflow';
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');
    
    // Clear existing data
    await User.deleteMany({});
    await Book.deleteMany({});
    await Transaction.deleteMany({});
    console.log('✅ Cleared existing data');

    // Create admins
    const admins = generateAdmins();
    const savedAdmins = await User.insertMany(admins);
    console.log(`✅ Created ${savedAdmins.length} Admin accounts`);

    // Create students
    const students = generateStudents();
    const savedStudents = await User.insertMany(students);
    console.log(`✅ Created ${savedStudents.length} Student accounts`);

    // Create books
    const books = generateBooks();
    const savedBooks = await Book.insertMany(books);
    console.log(`✅ Created ${savedBooks.length} Books with 8 different categories`);

    // Create some sample transactions
    const today = new Date();
    const dueDate = new Date(today);
    dueDate.setDate(today.getDate() + 14);

    const transactions = [];
    for (let i = 0; i < 10; i++) {
      const randomStudent = savedStudents[Math.floor(Math.random() * savedStudents.length)];
      const randomBook = savedBooks[Math.floor(Math.random() * savedBooks.length)];
      const randomAdmin = savedAdmins[Math.floor(Math.random() * savedAdmins.length)];

      transactions.push({
        book_id: randomBook._id,
        book_title: randomBook.title,
        student_id: randomStudent._id,
        student_name: `${randomStudent.first_name} ${randomStudent.last_name}`,
        librarian_id: randomAdmin._id,
        issue_date: new Date(today.getTime() - Math.random() * 10 * 24 * 60 * 60 * 1000),
        due_date: dueDate,
        status: 'ISSUED',
        fine_amount: 0
      });
    }

    await Transaction.insertMany(transactions);
    console.log(`✅ Created ${transactions.length} Sample Transactions`);

    console.log('\n🎉 Database seeded successfully!\n');
    
    console.log('📊 DATA SUMMARY:');
    console.log('═══════════════════════════════════════════');
    console.log(`✅ Admin Accounts: 5`);
    console.log(`   Usernames: admin1, admin2, admin3, admin4, admin5`);
    console.log(`   Password: admin123`);
    console.log(`\n✅ Student Accounts: 30`);
    console.log(`   Usernames: student1 - student30`);
    console.log(`   Password: password123`);
    console.log(`\n✅ Books: 100 (8 categories)`);
    console.log(`   Categories: Fiction, Science, Technology, Business,`);
    console.log(`               Self-Help, History, Art & Design, Philosophy`);
    console.log(`\n✅ Sample Transactions: 10`);
    console.log('═══════════════════════════════════════════\n');

    console.log('🔑 LOGIN CREDENTIALS:');
    console.log('═══════════════════════════════════════════');
    console.log('Admin (Librarian):');
    console.log('  Username: admin1');
    console.log('  Password: admin123');
    console.log('\nStudent:');
    console.log('  Username: student1');
    console.log('  Password: password123');
    console.log('═══════════════════════════════════════════\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDatabase();
