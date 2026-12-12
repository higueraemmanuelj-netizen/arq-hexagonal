import { Router } from "express"
import { UserRoute } from "./core/user/infrastructure/adapters/input/routes/user.route";
import { AuthRoute } from "./core/auth/infrastructure/adapters/input/routes/auth.route";
import { EmployeeRoute } from './employees/infrastructure/adapters/input/routes/employee.route';
import { CustomerRoute } from './customers/infrastructure/adapters/input/routes/customer.route';

export class FactoryRoute {
    constructor(
        private readonly userRoute: UserRoute,
        private readonly authRoute: AuthRoute,
        private readonly employeeRoute: EmployeeRoute,
         private readonly customerRoute: CustomerRoute,

    ) {}

    get router() {
        const router = Router();

        router.use("/users", this.userRoute.router);
        router.use("/auth", this.authRoute.router);
        router.use("/employees", this.employeeRoute.router);
        router.use("/customers", this.customerRoute.router);
        
        
        return router;
    }
}