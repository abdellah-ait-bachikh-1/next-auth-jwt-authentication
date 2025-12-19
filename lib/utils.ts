export function isErrorField(
  errors: Record<string, string[] | undefined> | null,
  field: string
) {
  return errors
    ? errors[field]
      ? errors[field].length > 0
        ? true
        : false
      : false
    : false;
}
