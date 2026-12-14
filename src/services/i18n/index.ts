import messages from './pl.json';

export const pl = {
  ...messages,
  garage: {
    ...messages.garage,
    addedToast: (displayName: string) =>
      messages.garage.addedToast.replaceAll('{displayName}', displayName),
    selectedToast: (displayName: string) =>
      messages.garage.selectedToast.replaceAll('{displayName}', displayName),
    vinLine: (vin: string) => messages.garage.vinLine.replaceAll('{vin}', vin),
  },
};
