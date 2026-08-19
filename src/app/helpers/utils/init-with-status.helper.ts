import { Observable, of } from 'rxjs';
import { catchError, map, startWith } from 'rxjs/operators';

// Services
import { ErrorHandlerService } from '@services/error-handler.service';

// Interfaces
import { IDataStructure, STATUS } from '@interfaces/stucture-data-api.interface';

const _errHandler = new ErrorHandlerService();

export function initDataWithStatusHelper<T>(obs: Observable<T>): Observable<IDataStructure<T>> {
  const INITIAL_STATE: IDataStructure<T> = {
    data: null,
    status: STATUS.loading,
    error: null,
  };

  return obs.pipe(
    map((res: T) => ({ data: res, status: STATUS.success, error: null })),
    startWith(INITIAL_STATE),
    catchError((err: unknown) => of({ data: null, status: STATUS.error, error: _errHandler.handle(err) }))
  );
}
