const { z } = require('zod');

const signupSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(60),
  email: z.string().trim().email('Please provide a valid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain an uppercase letter')
    .regex(/[0-9]/, 'Password must contain a number'),
});

const loginSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(60).optional(),
  college: z.string().trim().max(120).optional(),
  graduationYear: z.number().int().min(1990).max(2035).optional(),
  theme: z.enum(['light', 'dark', 'system']).optional(),
});

const reportSubmissionSchema = z.object({
  name: z.string().trim().min(2, 'Name is required'),
  email: z.string().trim().email('Please provide a valid email'),
  targetRole: z.string().trim().min(2, 'Target role is required'),
  targetCompany: z.string().trim().min(1, 'Target company is required'),
  experience: z.string().trim().min(1, 'Experience is required'),
  skills: z
    .union([z.array(z.string()), z.string()])
    .transform((val) => (Array.isArray(val) ? val : val.split(',').map((s) => s.trim()).filter(Boolean))),
  interviewType: z.enum(['Technical', 'HR', 'Behavioral', 'Managerial', 'Full Loop']),
});

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const details = result.error.errors.map((e) => ({ field: e.path.join('.'), message: e.message }));
    return res.status(400).json({ status: 'fail', message: 'Validation failed', details });
  }
  req.body = result.data;
  next();
};

module.exports = {
  signupSchema,
  loginSchema,
  updateProfileSchema,
  reportSubmissionSchema,
  validate,
};
