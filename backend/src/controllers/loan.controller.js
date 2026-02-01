import Loan from "../models/LoanApplication.js";

export const createLoan = async (req, res, next) => {
  try {
    const loan = await Loan.create({
      ...req.body,
      agent: req.user.id,
    });
    res.status(201).json(loan);
  } catch (err) {
    next(err);
  }
};

/* Agent sees own loans */
export const getMyLoans = async (req, res, next) => {
  try {
    const loans = await Loan.find({ agent: req.user.id });
    res.json(loans);
  } catch (err) {
    next(err);
  }
};

export const getAllLoans = async (req, res, next) => {
  try {
    console.log("aagye oyee!!")
    const loans = await Loan.find()
      .populate("agent", "name email")
      .populate("reviewedBy", "name email");
      res.json(loans)
  } catch (error) {
    next(error);
  }
};

export const reviewLoan = async (req, res, next) => {
  try {
    const { status, adminRemark } = req.body;

    const loan = await Loan.findByIdAndUpdate(
      req.params.id,
      {
        status,
        adminRemark,
        reviewedBy: req.user.id,
      },
      { new: true },
    );
    res.json(loan);
  } catch (error) {
    next(error);
  }
};
