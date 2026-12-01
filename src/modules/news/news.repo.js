import News from "../../models/news.model";

class newsRepo {
    async create(data) {
        return await News.create
    }
}

module.exports = new newsRepo()