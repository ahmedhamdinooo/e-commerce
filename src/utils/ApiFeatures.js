import qs from 'qs';
import env from "../../config/config.js";

class Apifeature {
    constructor(mongooseQuery, queryObj, params) {
        this.mongooseQuery = mongooseQuery;
        this.queryObj = queryObj; 
        this.params = params;
    }

    pagnition() {
        let page = this.queryObj.page * 1 || 1;
        if (page < 1) page = 1;
        let limit = 5;
        let skip = (page - 1) * limit;
        this.mongooseQuery.skip(skip).limit(limit);
        this.page = page;
        return this;
    }

    filter() {
        let filter = qs.parse(qs.stringify(this.queryObj));
        let excludedQuery = ['page', 'sort', 'keyword', 'fields'];
        excludedQuery.forEach(elm => delete filter[elm]);

        filter = JSON.stringify(filter);
        filter = filter.replace(/\b(gte|gt|lte|lt)\b/g, match => `$${match}`);
        filter = JSON.parse(filter);

        if (this.params.categoryId) {
            filter.category = this.params.categoryId;
        }

        this.mongooseQuery.find(filter);
        return this;
    }

    sort() {
        if (this.queryObj.sort) {
            let sortedBy = this.queryObj.sort.split(",").join(" ");
            this.mongooseQuery.sort(sortedBy);
        }
        return this;
    }

    search() {
        if (this.queryObj.keyword) {
            let keyword = this.queryObj.keyword;
            this.mongooseQuery.find({
                $or: [
                    { name: { $regex: keyword, $options: "i" } },
                    { description: { $regex: keyword, $options: "i" } },
                ],
            });
        }
        return this;
    }

    fields() {
        if (this.queryObj.fields) {
            let fields = this.queryObj.fields.split(",").join(" ");
            this.mongooseQuery.select(fields);
        }
        return this;
    }
}

export default Apifeature;
