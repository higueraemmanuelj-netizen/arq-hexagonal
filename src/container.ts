import { MongoConfig } from "./common/infrastructure/config/mongo.config";
import { BcryptPasswordHasherAdapter } from "./common/infrastructure/adapters/output/security/bcrypt-password-hasher.adapter";
import { JwtGenerateAdapter } from "./common/infrastructure/adapters/output/security/jwt-generate.adapter";
import { FactoryRoute } from "./factory-route";
import { AppServer } from "./server";
import { HttpErrorHandler } from "./common/infrastructure/adapters/input/handlers/http-error.handler";
import { InMemoryUserRepository } from "./core/user/infrastructure/adapters/output/persistence/in-memory/in-memory-user.repository";
import { MongoUserRepository } from "./core/user/infrastructure/adapters/output/persistence/mongo/mongo-user.repository";
import { CreateUserUseCase } from "./core/user/application/uses-cases/create-user.use-case";
import { UpdateUserUseCase } from "./core/user/application/uses-cases/update-user.use-case";
import { DeleteUserUseCase } from "./core/user/application/uses-cases/delete-user.use-case";
import { FinOneUserByIdUseCase } from "./core/user/application/uses-cases/find-one-user-by-id.use-case";
import { FindOneUserByEmailUseCase } from "./core/user/application/uses-cases/find-one-user-by-email.use-case";
import { FindAllUsersUseCase } from "./core/user/application/uses-cases/find-all-users.use-case";
import { SignInUseCase } from "./core/auth/application/use-cases/sign-in.use-case";
import { SignUpUseCase } from "./core/auth/application/use-cases/sign-up.use-case";
import { UserController } from "./core/user/infrastructure/adapters/input/controllers/user.controller";
import { AuthController } from "./core/auth/infrastructure/adapters/input/controllers/auth.controller";
import { UserRoute } from "./core/user/infrastructure/adapters/input/routes/user.route";
import { AuthRoute } from "./core/auth/infrastructure/adapters/input/routes/auth.route";
import { envConfig } from "./common/infrastructure/config/env.config";
import { InMemorySupplierRepository } from './supplier/infrastructure/adapters/output/persistence/in memory/in-memory-supplier.repository';
import { InMemoryEmployeeRepository } from './employees/infrastructure/adapters/output/persistence/in-memory/in-memory-employee.repository';
import { InMemoryCustomerRepository } from "./customers/infrastructure/adapters/output/persistence/in-memory/in-memory-customer.repository";
import { CreateSupplierUsesCases } from './supplier/application/uses-cases/create-supplier.uses-cases';
import { UpdateSupplierUsesCases} from './supplier/application/uses-cases/update-supplier.uses-cases';
import { DeleteSupplierUseCase } from './supplier/application/uses-cases/delete-supplier.uses-cases';
import { FindOneSupplierByIDUseCase } from './supplier/application/uses-cases/Find-One-supplier-By-ID.uses-cases';
import { FindAllSupplierUSeCase } from './supplier/application/uses-cases/find-all-supplier.uses-cases';
import { CreateCustomerUseCase } from './customers/application/uses-cases/create-customer.use-case';
import { UpdateCustomerUseCase } from "./customers/application/uses-cases/update-customer.use-case";
import { DeleteCustomerUseCase } from "./customers/application/uses-cases/delete-customer.use-case";
import { FindOneByIDCustomerUseCase } from './customers/application/uses-cases/find-one-by-id-customer.use-case';
import { FindAllCustomersUseCase} from "./customers/application/uses-cases/find-all-customer.use-case";
import { CreateEmployeeUseCase } from "./employees/application/uses-case/create-employees.use-case";
import { UpdateEmployeeUseCase } from "./employees/application/uses-case/update-employees.use-case";
import { DeleteEmployeeUseCase } from "./employees/application/uses-case/delete-employees.use-case";
import { FindOneEmployeeByIdUseCase } from "./employees/application/uses-case/find-one-employees-by-id.use-case";
import { FindAllEmployeesUseCase } from "./employees/application/uses-case/find-all-employees.use-case";
import { SupplierController } from "./supplier/infrastructure/adapters/input/controllers/supplier.controller";
import { CustomerController } from "./customers/infrastructure/adapters/input/controllers/customer.controller";
import { EmployeeController } from "./employees/infrastructure/adapters/input/controllers/employee.controller";
import { CustomerRoute } from "./customers/infrastructure/adapters/input/routes/customer.route";
import { EmployeeRoute } from "./employees/infrastructure/adapters/input/routes/employee.route";
import { SupplierRoute } from "./supplier/infrastructure/adapters/input/routes/supplier.route";


const httpErrorHandler = new HttpErrorHandler();

const inMemoryUserRepository = new InMemoryUserRepository()
const mongoUserRepository = new MongoUserRepository()
const inMemoryEmployeeRepository = new InMemoryEmployeeRepository ()
const inMemoryCustomerRepository = new InMemoryCustomerRepository ()
const inMemorySupplierRepository = new InMemorySupplierRepository()

const bcryptPasswordHasherAdapter = new BcryptPasswordHasherAdapter(envConfig.saltRound);
const jwtGenerateAdapter = new JwtGenerateAdapter(envConfig.jwtSecret);

//* Use Case (User)
const createUserUseCase = new CreateUserUseCase(mongoUserRepository, bcryptPasswordHasherAdapter);
const updateUserUseCase = new UpdateUserUseCase(mongoUserRepository);
const deleteUserUseCase = new DeleteUserUseCase(mongoUserRepository);
const findOneUserByIdUseCase = new FinOneUserByIdUseCase(mongoUserRepository);
const findOneUserByEmailUseCase = new FindOneUserByEmailUseCase(mongoUserRepository);
const findAllUsersUseCase = new FindAllUsersUseCase(mongoUserRepository);

//* Use Case (Auth)
const signInUseCase = new SignInUseCase(mongoUserRepository, bcryptPasswordHasherAdapter, jwtGenerateAdapter)
const signUpUseCase = new SignUpUseCase(mongoUserRepository, bcryptPasswordHasherAdapter)


//* Use Case (Employee)
const createEmployeeUseCase = new CreateEmployeeUseCase(inMemoryEmployeeRepository);
const updateEmployeeUseCase = new UpdateEmployeeUseCase (inMemoryEmployeeRepository);
const deleteEmployeeUseCase = new DeleteEmployeeUseCase (inMemoryEmployeeRepository);
const findOneByIDEmployeeUseCase = new FindOneEmployeeByIdUseCase (inMemoryEmployeeRepository);
const findAllEmployessUseCase = new FindAllEmployeesUseCase (inMemoryEmployeeRepository);


//* Use Case (Customer)
const createCustomerUseCase = new CreateCustomerUseCase(inMemoryCustomerRepository);
const updateCustomerUseCase = new UpdateCustomerUseCase (inMemoryCustomerRepository);
const deleteCustomerUseCase = new DeleteCustomerUseCase(inMemoryCustomerRepository);
const findOneByIDCustomerUseCase = new FindOneByIDCustomerUseCase (inMemoryCustomerRepository);
const findAllCustomersUseCase = new FindAllCustomersUseCase(inMemoryCustomerRepository);

//* Use Case (Supplier)
const createSupplierUsesCases = new CreateSupplierUsesCases(inMemorySupplierRepository);
const updateSupplierUsesCases = new UpdateSupplierUsesCases(inMemorySupplierRepository);
const deleteSupplierUseCase =  new DeleteSupplierUseCase(inMemorySupplierRepository);
const findOneSupplierByIDUseCase = new FindOneSupplierByIDUseCase(inMemorySupplierRepository);
const findAllSupplierUSeCase = new FindAllSupplierUSeCase(inMemorySupplierRepository);

//* Controllers (User)
const userController = new UserController(
    createUserUseCase,
    updateUserUseCase,
    deleteUserUseCase,
    findOneUserByIdUseCase,
    findOneUserByEmailUseCase,
    findAllUsersUseCase,
    httpErrorHandler
)
//* Controllers (Auth)
const authController = new AuthController(
    signInUseCase,
    signUpUseCase,
    httpErrorHandler
)


//* Controllers (Employee)
const employeeController = new EmployeeController(
    createEmployeeUseCase,
    updateEmployeeUseCase,
    deleteEmployeeUseCase,
    findOneByIDEmployeeUseCase,
    findAllEmployessUseCase
    
)

//* Controllers (Customer)
const customerController = new CustomerController(
    createCustomerUseCase,
    updateCustomerUseCase,
    deleteCustomerUseCase,
    findOneByIDCustomerUseCase,
    findAllCustomersUseCase

)

//* Controller (Supplier)

const supplierController = new SupplierController(
    createSupplierUsesCases,
    updateSupplierUsesCases,
    deleteSupplierUseCase,
    findOneSupplierByIDUseCase,
    findAllSupplierUSeCase
)

//* Routes (User)
const userRoute = new UserRoute(userController);

//* Routes (Auth)
const authRoute = new AuthRoute(authController);


//* Routes (Employee)
const employeeRoute = new EmployeeRoute (employeeController);

//* Routes (Customer)
const customerRoute = new CustomerRoute(customerController);

const supplierRoute = new SupplierRoute(supplierController)



const factory = new FactoryRoute(userRoute, authRoute, employeeRoute, customerRoute, supplierRoute);

export const mongoConfig = new MongoConfig({
    uri: envConfig.mongoUri,
    dbName: envConfig.mongoDbName
});


export const server = new AppServer({ port: envConfig.port, router: factory.router });




