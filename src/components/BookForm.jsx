import { useState } from 'react';
import { CATEGORIES } from '../utils/localStorage';
import { BookOpen, User, Tag, AlertCircle } from 'lucide-react';

export default function BookForm({
  initialValues = { title: '', author: '', category: '' },
  onSubmit,
  submitLabel = 'Save Book',
}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  function validate(vals) {
    const errs = {};
    if (!vals.title.trim()) errs.title = 'Title is required';
    else if (vals.title.trim().length < 2)
      errs.title = 'Title must be at least 2 characters';
    if (!vals.author.trim()) errs.author = 'Author is required';
    if (!vals.category) errs.category = 'Please select a category';
    return errs;
  }

  function handleChange(field, value) {
    const updated = { ...values, [field]: value };
    setValues(updated);
    if (touched[field]) setErrors(validate(updated));
  }

  function handleBlur(field) {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(values));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setTouched({ title: true, author: true, category: true });
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length === 0) onSubmit(values);
  }

  function inputClass(field) {
    return `w-full px-4 py-2.5 bg-background border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all ${
      errors[field] && touched[field]
        ? 'border-destructive focus:ring-destructive/30'
        : 'border-border focus:ring-primary/30 focus:border-primary'
    }`;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-foreground flex items-center gap-1.5">
          <BookOpen className="w-4 h-4 text-muted-foreground" />
          Book Title
        </label>
        <input
          type="text"
          placeholder="e.g. Atomic Habits"
          value={values.title}
          onChange={(e) => handleChange('title', e.target.value)}
          onBlur={() => handleBlur('title')}
          className={inputClass('title')}
        />
        {errors.title && touched.title && (
          <p className="flex items-center gap-1 text-xs text-destructive">
            <AlertCircle className="w-3 h-3" />
            {errors.title}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-foreground flex items-center gap-1.5">
          <User className="w-4 h-4 text-muted-foreground" />
          Author
        </label>
        <input
          type="text"
          placeholder="e.g. James Clear"
          value={values.author}
          onChange={(e) => handleChange('author', e.target.value)}
          onBlur={() => handleBlur('author')}
          className={inputClass('author')}
        />
        {errors.author && touched.author && (
          <p className="flex items-center gap-1 text-xs text-destructive">
            <AlertCircle className="w-3 h-3" />
            {errors.author}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-foreground flex items-center gap-1.5">
          <Tag className="w-4 h-4 text-muted-foreground" />
          Category
        </label>
        <select
          value={values.category}
          onChange={(e) => handleChange('category', e.target.value)}
          onBlur={() => handleBlur('category')}
          className={inputClass('category')}
        >
          <option value="">Select a category...</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.category && touched.category && (
          <p className="flex items-center gap-1 text-xs text-destructive">
            <AlertCircle className="w-3 h-3" />
            {errors.category}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="mt-2 w-full py-2.5 px-4 bg-primary text-primary-foreground text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity"
      >
        {submitLabel}
      </button>
    </form>
  );
}
