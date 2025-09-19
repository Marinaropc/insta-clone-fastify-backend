import type { FastifyInstance } from "fastify";

const highlightedService = (fastify: FastifyInstance) => {
    return {
        getAll: async () => {
            fastify.log.info(`Retrieving highlights`);

            const highlights = fastify.transactions.highlights.getAll();
            return highlights;
        },

        getById: async (id:number) => {
            fastify.log.info(`Retrieving that ONE higlight`);

            const highlight = fastify.transactions.highlights.getById(id);
            return highlight
        }
    };
};

export { highlightedService };