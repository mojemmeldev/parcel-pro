import { IBranch } from './branch.interface.js';
import { Branch } from './branch.model.js';

// NOTE: Temporary Mongoose-based service in existing scaffold. Approved decision requires MongoDB Native Driver (no Mongoose).
const getAllBranches = async () => {
  return Branch.find();
};

const createBranch = async (payload: IBranch) => {
  const existingBranch = await Branch.findOne({ branchCode: payload.branchCode });
  if (existingBranch) {
    throw new Error(`Branch with code ${payload.branchCode} already exists`);
  }

  return Branch.create(payload);
};

const getBranchById = async (id: string) => {
  const branch = await Branch.findById(id);

  if (!branch) {
    throw new Error(`Branch id ${id} not found.`);
  }

  return branch;
};

export const BranchService = {
  getAllBranches,
  createBranch,
  getBranchById,
};
