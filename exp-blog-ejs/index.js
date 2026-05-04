import express from 'express';
import bodyParser from 'body-parser';
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Dummy data for blog posts
let blogs = [
  { id: 1, title: 'First Post', content: 'This is the content of the first post.',author: 'Admin' },
  { id: 2, title: 'Second Post', content: 'This is the content of the second post.',author: 'User' },
  { id: 3, title: 'Third Post', content: 'This is the content of the third post.',author: 'User' }
];

app.get('/', (req, res) => {
  res.render('home', { title: 'Home Page' });
});

app.get('/blogs', (req, res) => {
  res.render('blogs', { title: 'Blogs', blogs });
});

app.get('/blogs/:id', (req, res) => {
  const blog = blogs.find(b => b.id === parseInt(req.params.id));
  if (!blog) {
    return res.status(404).render('error');
  }
  res.render('blogDetails', { title: blog.title, blog });
});
app.get('/addBlogs', (req, res) => {
  res.render('addBlogs', { title: 'Add Blog' });
});
app.post('/addBlogs', (req, res) => {
  const { title, content, author } = req.body;
  const newBlog = {
    id: blogs.length + 1,
    title,
    content,
    author
  };
  blogs.push(newBlog);
  res.redirect('/blogs');
});

app.use((req, res) => {
  res.status(404).render('error');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
})