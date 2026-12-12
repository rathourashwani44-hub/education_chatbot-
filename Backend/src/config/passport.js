import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as GitHubStrategy } from 'passport-github2';
import { Strategy as FacebookStrategy } from 'passport-facebook';
import User from '../models/User.js';
import { SERVER_URL } from './env.js';

const base = `${SERVER_URL}/api/auth`;

/** Finds the user by provider id, then by email (linking accounts), or creates a new one. */
async function findOrCreate(provider, profile, email, avatar) {
  const idField = `${provider}Id`;

  let user = await User.findOne({ [idField]: profile.id });
  if (user) {
    if (avatar && user.avatar !== avatar) {
      user.avatar = avatar;
      await user.save();
    }
    return user;
  }

  if (!email) {
    const err = new Error('no_email');
    err.code = 'no_email';
    throw err;
  }
  email = email.toLowerCase();

  user = await User.findOne({ email });
  if (user) {
    user[idField] = profile.id;
    if (!user.avatar && avatar) user.avatar = avatar;
    await user.save();
    return user;
  }

  return User.create({
    name: profile.displayName || profile.username || email.split('@')[0],
    email,
    avatar,
    [idField]: profile.id,
  });
}

const wrap = (provider, pickEmail) => async (accessToken, refreshToken, profile, done) => {
  try {
    const email = pickEmail(profile);
    const avatar = profile.photos?.[0]?.value;
    done(null, await findOrCreate(provider, profile, email, avatar));
  } catch (err) {
    done(err);
  }
};

if (process.env.GOOGLE_CLIENT_ID) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: `${base}/google/callback`,
      },
      wrap('google', (p) => p.emails?.find((e) => e.verified)?.value)
    )
  );
}

if (process.env.GITHUB_CLIENT_ID) {
  passport.use(
    new GitHubStrategy(
      {
        clientID: process.env.GITHUB_CLIENT_ID,
        clientSecret: process.env.GITHUB_CLIENT_SECRET,
        callbackURL: `${base}/github/callback`,
        scope: ['user:email'],
      },
      wrap('github', (p) => (p.emails?.find((e) => e.primary && e.verified) ?? p.emails?.find((e) => e.verified))?.value)
    )
  );
}

if (process.env.FACEBOOK_APP_ID) {
  passport.use(
    new FacebookStrategy(
      {
        clientID: process.env.FACEBOOK_APP_ID,
        clientSecret: process.env.FACEBOOK_APP_SECRET,
        callbackURL: `${base}/facebook/callback`,
        profileFields: ['id', 'displayName', 'emails', 'photos'],
      },
      wrap('facebook', (p) => p.emails?.[0]?.value)
    )
  );
}
