import { use } from "react";
import Card from "../main/Card";

const Product = ({modelPromise}) => {

    const models = use(modelPromise);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {
                models.map(model => (
                    <Card
                        key={model.id}
                        model={model}
                        
                    />
                ))
            }
        </div>
    );
};

export default Product;