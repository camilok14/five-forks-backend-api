import Anthropic from '@anthropic-ai/sdk';

export interface Receipt {
  items: Array<{
    name: string;
    quantity: number;
    unitPriceAmount: number;
  }>;
  preAmount: number;
  tip: number;
  amount: number;
  subject: string;
}

export const ReceiptJSONSchema: Anthropic.Messages.Tool.InputSchema = {
  type: 'object',
  properties: {
    items: {
      description: 'Array of elements present in the receipt',
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the item on the receipt',
          },
          quantity: {
            type: 'integer',
            description:
              'How many units of this items are stated on the receipt',
          },
          unitPriceAmount: {
            type: 'integer',
            descripton: 'Unitary price of the item',
          },
        },
      },
    },
    preAmount: {
      type: 'integer',
      description:
        'This number must be the sum of every unitPriceAmount times quantity of all elements in items array',
    },
    tip: {
      type: 'integer',
      description: 'Suggested tip should be 10% of preAmount',
    },
    amount: {
      type: 'integer',
      description:
        'This is the final amount the client should pay. It is the sum of tip and preAmount. It ussually is stated as final amount to pay in the receipt',
    },
    subject: {
      type: 'string',
      description:
        'This is a short description for the user to easily identiy the ocassion or motive for this expense. It can be guessed using every detail on the receipt such as date, hour, name of restaurant, items consomed. It must be in spanish. Pay special attention on the hour, for example if it is before 11:00 Hrs or after 16:00 Hrs it hardly could be "almuerzo".',
    },
  },
};
