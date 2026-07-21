export const validatePlace = (req, res, next) => {

  const { name, state, price, rating } = req.body;

  if (!name || !state || price == null || rating == null) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    });
  }

  if (typeof price !== "number" || typeof rating !== "number") {
    return res.status(400).json({
      success: false,
      message: "Price and Rating must be numbers"
    });
  }

  next();
};