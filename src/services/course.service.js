// service to handle course-related operations

const Course = require("../models/Course");

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const getCourses = async (query) => {
  const {
    page = 1,
    limit = 8,
    search = "",
    sort = "",
    category,
    tags,
  } = query;

  // Validate and sanitize pagination parameters
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 8)); // Max 100 items per page

  const filter = {};

  if (search && typeof search === "string" && search.trim()) {
    const safeSearch = escapeRegex(search.trim());
    filter.$or = [
      { title: { $regex: safeSearch, $options: "i" } },
      { instructorName: { $regex: safeSearch, $options: "i" } },
    ];
  }

  if (category && typeof category === "string" && category.trim()) {
    const safeCategory = escapeRegex(category.trim());
    filter.category = { $regex: safeCategory, $options: "i" };
  }

  if (tags && typeof tags === "string" && tags.trim()) {
    const tagRegexes = tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .map((t) => new RegExp(escapeRegex(t), "i"));

    if (tagRegexes.length > 0) {
      filter.tags = { $in: tagRegexes };
    }
  }

  let sortObj = {};
  if (sort === "price_asc") sortObj.price = 1;
  if (sort === "price_desc") sortObj.price = -1;

  const skip = (pageNum - 1) * limitNum;

  const [courses, total] = await Promise.all([
    Course.find(filter)
      .sort(sortObj)
      .skip(skip)
      .limit(limitNum),
    Course.countDocuments(filter),
  ]);

  return {
    courses,
    total,
    page: pageNum,
    totalPages: Math.ceil(total / limitNum),
  };
};

const getCourseById = async (id) => {
  const course = await Course.findById(id);
  if (!course) throw new Error("Course not found");
  return course;
};

module.exports = { getCourses, getCourseById };