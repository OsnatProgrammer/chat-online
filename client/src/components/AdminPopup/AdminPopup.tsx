import { useEffect, useState } from "react";
import { getAuditLogs } from "../../services/auditService";
import * as S from "./AdminPopup.style";
import { AuditLog } from "../../services/types";

interface AdminPopupProps {
  onClose: () => void;
}

const AdminPopup = ({ onClose }: AdminPopupProps) => {
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterKeyword, setFilterKeyword] = useState("");
  const [filterStartDate, setFilterStartDate] = useState("");
  const [filterEndDate, setFilterEndDate] = useState("");

  useEffect(() => {
    const fetchAuditLogs = async () => {
      try {
        const logs = await getAuditLogs();
        if (Array.isArray(logs)) {
          setAuditLogs(logs);
          setFilteredLogs(logs);
        } else {
          console.error("Received data is not an array:", logs);
          setAuditLogs([]);
          setFilteredLogs([]);
          setError("נתונים שהתקבלו אינם בפורמט תקין.");
        }
      } catch (err) {
        console.error("Failed to fetch audit logs:", err);
        setError("שגיאה בטעינת נתונים.");
      } finally {
        setLoading(false);
      }
    };
    fetchAuditLogs();
  }, []);

  useEffect(() => {
    const applyFilters = () => {
      const filtered = auditLogs.filter(log => {
        const keywordMatch = 
          log.action.toLowerCase().includes(filterKeyword.toLowerCase()) || 
          (log.user_name && log.user_name.toLowerCase().includes(filterKeyword.toLowerCase())) ||
          (log.message_content && log.message_content.toLowerCase().includes(filterKeyword.toLowerCase()));

        const logDate = new Date(log.created_at);
        const startDate = filterStartDate ? new Date(filterStartDate) : null;
        const endDate = filterEndDate ? new Date(filterEndDate) : null;

        const dateMatch =
          (!startDate || logDate >= startDate) &&
          (!endDate || logDate <= endDate);

        return keywordMatch && dateMatch;
      });
      setFilteredLogs(filtered);
    };
    applyFilters();
  }, [auditLogs, filterKeyword, filterStartDate, filterEndDate]);

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false 
    };
    return new Intl.DateTimeFormat('he-IL', options).format(date);
  };

  if (loading) {
    return (
      <S.Overlay onClick={onClose}>
        <S.PopupContainer onClick={(e) => e.stopPropagation()}>
          <S.Loading>טוען נתונים...</S.Loading>
        </S.PopupContainer>
      </S.Overlay>
    );
  }

  return (
    <S.Overlay onClick={onClose}>
      <S.PopupContainer onClick={(e) => e.stopPropagation()}>
        <S.CloseButton onClick={onClose}>&times;</S.CloseButton>
        <S.Title>רשימת פעולות של משתמשים</S.Title>

        <S.FilterContainer>
          <S.FilterInput
            type="text"
            placeholder="חפש..."
            value={filterKeyword}
            onChange={(e) => setFilterKeyword(e.target.value)}
          />
          <S.DateFilter>
            <S.FilterLabel>מתאריך</S.FilterLabel>
            <S.FilterInput
              type="datetime-local"
              value={filterStartDate}
              onChange={(e) => setFilterStartDate(e.target.value)}
            />
          </S.DateFilter>
          <S.DateFilter>
            <S.FilterLabel>עד</S.FilterLabel>
            <S.FilterInput
              type="datetime-local"
              value={filterEndDate}
              onChange={(e) => setFilterEndDate(e.target.value)}
            />
          </S.DateFilter>
        </S.FilterContainer>

        {error ? (
          <S.ErrorMessage>{error}</S.ErrorMessage>
        ) : (
          <S.LogTableWrapper> 
            <S.LogTable>
              <thead>
                <tr>
                  <th>מספר סידורי</th>
                  <th>פעולה</th>
                  <th>שם משתמש</th>
                  <th>תאריך</th>
                  <th>פרטים</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log) => (
                  <S.LogEntry key={log.id}>
                    <td>{log.id}</td>
                    <td>{log.action}</td>
                    <td>{log.user_name}</td>
                    <td>{formatDateTime(log.created_at)}</td> 
                    <td>{log.message_content}</td>
                  </S.LogEntry>
                ))}
              </tbody>
            </S.LogTable>
          </S.LogTableWrapper>
        )}
      </S.PopupContainer>
    </S.Overlay>
  );
};

export default AdminPopup;