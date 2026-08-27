const customerAuthService =
  require('../services/customerAuthService');

async function register(req, res) {
  const {
    firstName,
    lastName,
    email,
  } = req.body || {};

  const result =
    await customerAuthService.register({
      firstName,
      lastName,
      email,
    });

  res
    .status(201)
    .json(result);
}

async function login(req, res) {
  const {
    email,
    password,
  } = req.body || {};

  const result =
    await customerAuthService.login({
      email,
      password,
    });

  res.json(result);
}

async function forgotPassword(
  req,
  res
) {
  const {
    email,
  } = req.body || {};

  const result =
    await customerAuthService
      .forgotPassword(email);

  res.json(result);
}

async function setPassword(
  req,
  res
) {
  const {
    token,
    password,
    confirmPassword,
  } = req.body || {};

  const result =
    await customerAuthService
      .setPassword({
        token,
        password,
        confirmPassword,
      });

  res.json(result);
}

module.exports = {
  register,
  login,
  forgotPassword,
  setPassword,
};