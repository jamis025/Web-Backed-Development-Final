import bcrypt from 'bcrypt';
import pool from '../../db/index.js'; // Adjust path to your PostgreSQL connection/model

// GET /register
export const getRegisterPage = (req, res) => {
  res.render('auth/register', {
    title: 'Register',
    errors: [],
    formData: {}
  });
};

// POST /register
export const postRegister = async (req, res, next) => {
  const { name, email, password } = req.body;

  try {
    // 1. Check if email already exists
    const existingUser = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email.toLowerCase().trim()]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).render('auth/register', {
        title: 'Register',
        errors: [{ msg: 'An account with that email already exists.' }],
        formData: { name, email }
      });
    }

    // 2. Hash password and insert new standard user
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES ($1, $2, $3, 'user')
       RETURNING id, name, email, role`,
      [name.trim(), email.toLowerCase().trim(), hashedPassword]
    );

    // 3. Log the user in via session
    req.session.user = result.rows[0];
    req.session.save((err) => {
      if (err) return next(err);
      res.redirect('/');
    });
  } catch (error) {
    next(error);
  }
};

// GET /login
export const getLoginPage = (req, res) => {
  res.render('auth/login', {
    title: 'Login',
    errors: [],
    formData: {}
  });
};

// POST /login
export const postLogin = async (req, res, next) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query(
      'SELECT id, name, email, password_hash, role FROM users WHERE email = $1',
      [email.toLowerCase().trim()]
    );

    const user = result.rows[0];
    if (!user) {
      return res.status(401).render('auth/login', {
        title: 'Login',
        errors: [{ msg: 'Invalid email or password.' }],
        formData: { email }
      });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).render('auth/login', {
        title: 'Login',
        errors: [{ msg: 'Invalid email or password.' }],
        formData: { email }
      });
    }

    req.session.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    };

    req.session.save((err) => {
      if (err) return next(err);
      res.redirect('/');
    });
  } catch (error) {
    next(error);
  }
};

// POST /logout
export const postLogout = (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('connect.sid');
    res.redirect('/login');
  });
};
