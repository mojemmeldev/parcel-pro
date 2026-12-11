export type BranchStatus = 'ACTIVE' | 'INACTIVE';

export interface IBranch {
  branchCode: string;
  name: string;
  address: string;
  district: string;
  area: string;
  phone: string;
  status?: BranchStatus;
}

