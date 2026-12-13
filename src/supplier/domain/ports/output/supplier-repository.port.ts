import { CreateSupplierCommand } from '../../command/create-supplier.command';
import { UpdateSupplierCommand } from '../../command/update-supplier.command';
import { Supplier } from '../../value-objects/supplier';
import { SupplierID } from '../../value-objects/supplier-id';
import { PaginationCommand } from '../../../../common/domain/commands/pagination.command';
export abstract class SupplierRepositoryPort{

    abstract save(createSupplierCommand:CreateSupplierCommand): Promise<void>
    abstract update(updateSupplierCommand: UpdateSupplierCommand): Promise<void>
    abstract delete(ID:SupplierID): Promise<void>
    abstract findOneByID(ID:SupplierID): Promise<Supplier | null>
    abstract findAll(paginationCommand:PaginationCommand): Promise<Supplier[] | null>
}