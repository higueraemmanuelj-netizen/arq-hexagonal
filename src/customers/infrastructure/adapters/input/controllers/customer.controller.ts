import { CreateCustomerUseCase } from '../../../../application/uses-cases/create-customer.use-case';
import { UpdateCustomerUseCase } from '../../../../application/uses-cases/update-customer.use-case';
import { DeleteCustomerUseCase } from '../../../../application/uses-cases/delete-customer.use-case';
import { FindOneByIDCustomerUseCase } from '../../../../application/uses-cases/find-one-by-id-customer.use-case';
import { FindAllCustomersUseCase } from '../../../../application/uses-cases/find-all-customer.use-case';
import { Request, Response } from 'express';
import { CreateCustomerRequest } from '../../../../application/dtos/request/create-customer.request';
import { UpdateCustomerRequest } from '../../../../application/dtos/request/update-customer.request';
import { PaginationRequest } from '../../../../../common/application/dtos/requests/pagination.request';

export class CustomerController {
      constructor(
        private readonly createCustomerUseCase: CreateCustomerUseCase,
        private readonly updateCustomerUseCase: UpdateCustomerUseCase,
        private readonly deleteCustomerUseCase: DeleteCustomerUseCase,
        private readonly FindOneByIDCustomerUseCase: FindOneByIDCustomerUseCase,
        private readonly FindAllCustomersUseCase: FindAllCustomersUseCase,
      ) {}
    
      create = (req: Request, res: Response): void => {
        const [error, createCustomerRequest ] = CreateCustomerRequest.validate(
          req.body,
        );
    
        if (error) {
          res.status(400).json({ error, status: 400 });
          return;
        }
    
        this.createCustomerUseCase
          .execute(createCustomerRequest!)
          .then((customer) => res.status(201).json(customer))
          .catch((error) => res.json(error));
      };
    
      update = (req: Request, res: Response): void => {
        const [error, createCustomerRequest] = UpdateCustomerRequest.validate(
          req.body,
        );
    
        if (error) {
          res.status(400).json({ error, status: 400 });
          return;
        }
    
        this.updateCustomerUseCase
          .execute(createCustomerRequest!)
          .then((customer) => res.status(200).json(customer))
          .catch((error) => res.json(error));
      };
    
      delete = (req: Request, res: Response): void => {
        this.deleteCustomerUseCase
          .execute(req.params.id as string)
          .then((customer) => res.status(200).json(customer))
          .catch((error) => res.json(error));
      };
    
      findOne = (req: Request, res: Response): void => {
        this.FindOneByIDCustomerUseCase
          .execute(req.params.id as string)
          .then((customer) => res.status(200).json(customer))
          .catch((error) => res.json(error));
      };
    
      findAllCustomers = (req: Request, res: Response): void => {
        const [error, paginationRequest] = PaginationRequest.validate (req.query) ;
    
        if (error) {
          res.status(400).json({ error, status: 400 });
          return;
        }
    
        this.FindAllCustomersUseCase.execute (paginationRequest!)
          .then((customer) => res.status(200).json(customer))
          .catch((error) => res.json(error));
      };
    }
    
