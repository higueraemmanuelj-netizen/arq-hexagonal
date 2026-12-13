import { DeleteSupplierUseCase } from '../../../../application/uses-cases/delete-supplier.uses-cases';
import { FindOneSupplierByIDUseCase } from '../../../../application/uses-cases/Find-One-supplier-By-ID.uses-cases';
import { FindAllSupplierUSeCase } from '../../../../application/uses-cases/find-all-supplier.uses-cases';
import { Request, Response } from 'express';
import { CreateSupplierRequest } from '../../../../application/dtos/request/create-supplier.request';
import { UpdateSupplierUsesCases } from '../../../../application/uses-cases/update-supplier.uses-cases';
import { CreateSupplierUsesCases } from '../../../../application/uses-cases/create-supplier.uses-cases';
import { UpdateSupplierRequest } from '../../../../application/dtos/request/update-supplier.request';
import { PaginationRequest } from '../../../../../common/application/dtos/requests/pagination.request';
export class SupplierController{
    constructor(private readonly createSupplierUsesCases: CreateSupplierUsesCases,
        private readonly updateSupplierUsesCases:UpdateSupplierUsesCases,
        private readonly deleteSupplierUseCase: DeleteSupplierUseCase,
        private readonly FindOneSupplierByIDUseCase: FindOneSupplierByIDUseCase,
        private readonly FindAllSupplierUSeCase: FindAllSupplierUSeCase,
    ){}
    create = (req: Request , res: Response): void => {
        const [error, createSupplierRequest] = CreateSupplierRequest.validate(req.body)
        if(error){res.status(400).json({error, status: 400})}

        this.createSupplierUsesCases.execute(createSupplierRequest!)
            .then((supplier) => res.status(201).json(supplier))
            .catch((err) => res.json(err))
    }

    update = (req: Request , res: Response): void => {
        const [error, createSupplierRequest] = UpdateSupplierRequest.validate(req.body)
        if(error){res.status(400).json({error, status: 400})}

        this.updateSupplierUsesCases.execute(createSupplierRequest!)
            .then((supplier) => res.status(200).json(supplier))
            .catch((err) => res.json(err))

    }

    delete = (req: Request , res: Response): void => {

        this.deleteSupplierUseCase.execute(req.params.ID as string)
            .then((supplier) => res.status(200).json(supplier))
            .catch((err) => res.json(err))

    }

    finOndeByID = (req: Request , res: Response): void => {
        this.FindOneSupplierByIDUseCase.execute(req.params.ID as string)
             .then((supplier) => res.status(200).json(supplier))
            .catch((err) => res.json(err))
    }

    findAll  = (req: Request , res: Response): void => {
        const [error, paginationRequest] = PaginationRequest.validate(req.query);
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        this.FindAllSupplierUSeCase.execute(paginationRequest!)
        .then((supplier) => res.status(200).json(supplier))
        .catch((err) => res.json(err))

    }
}