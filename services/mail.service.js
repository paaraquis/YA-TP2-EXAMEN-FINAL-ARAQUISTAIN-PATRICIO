export const makeMailService = ({ logger = console } = {}) => ({
  async enviar({ to, subject, body }) {
    logger.log(`[MAIL] Para: ${to} | Asunto: ${subject} | ${body}`);
  },
});
