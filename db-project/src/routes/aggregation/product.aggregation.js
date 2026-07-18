import product from "../../schema/product.schema.js";


const productAggregate = async (req, res, next) => {

    try {
        const filteredProduct = await product.aggregate([
            {
                $match: {
                    status: 'completed',
                    stockQuantity: { $gt: 0 }
                }
            },
            {
                $group: {
                    _id: '$category',
                    amount: {
                        $sum: '$stockQuantity'
                    },
                    totalPrice: {
                        $sum: '$price'
                    }
                }
            },
            {
                $sort: {
                    amount: 1
                }
            },
            {
                $project: {
                    _id: 0,
                    category: '$_id',
                    amount: 1,
                    totalPrice: 1
                }

            }

        ])

        return res.status(200).json({
            message: 'aggregation success',
            data: filteredProduct
        })
    } catch (error) {
        console.error('aggregation error found', error.message);
        next(error);

    }

}

export default productAggregate;