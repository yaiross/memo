import moment from "moment";

export function formatDate(date: Date): string {
  if (!date) return date;
  const stringDate = `${moment(date).format("DD/MM/YYYY")}`;
  return stringDate;
}

export function formatDateWithTime(date: Date): string {
  if (!date) return date;
  const stringDate = `${moment(date).format("DD/MM/YYYY HH:MM:SS")}`;
  return stringDate;
}

export function capitalize(string: string): string {
  if (!string) return string;
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export function ellipsis(content: string | undefined, charLimit: number, lineLimit: number = 1): string | undefined {
  if (!content) return content;

  content = content.trim();
  let ellipsisContentArray: string[] = [];
  let contentArray: string[] = content.split("\n");

  contentArray.forEach((item: string, index: number): void => {
    const isTooManyChars: boolean = item.length > charLimit;
    let ellipsisContent: string = item.slice(0, charLimit);

    const isLastIndex: boolean = index === contentArray.length - 1;
    const isTooManyLines: boolean = contentArray.length > lineLimit;

    if ((isLastIndex && isTooManyLines) || isTooManyChars) {
      ellipsisContent = ellipsisContent + '...';
    }

    ellipsisContentArray.push(ellipsisContent);
  });

  const ellipsisContent: string = ellipsisContentArray.join("\n");
  return ellipsisContent;
}
