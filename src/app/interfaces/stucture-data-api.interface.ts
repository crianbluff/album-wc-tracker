export interface IDataStructure<T> {
  data: T | null;
  status: 'error' | 'loading' | 'success';
  error: IErrResp | null;
}

export interface IErrResp {
  message: string;
  status?: number;
}

export const STATUS = {
  loading: 'loading',
  success: 'success',
  error: 'error',
} as const;

export type Status = (typeof STATUS)[keyof typeof STATUS];

export interface State<T> {
  data: T | null;
  status: Status;
  error: string | null;
}
