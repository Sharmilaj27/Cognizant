import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;

public class StudentDAO {
    String url =
            "jdbc:mysql://localhost:3306/studentdb";
    String username = "root";
    String password = "root";
    public void insertStudent(
            int id,
            String name
    ) {
        try {

            Connection con =
                    DriverManager.getConnection(url,username,password);
            String query = "INSERT INTO students VALUES (?, ?)";
            PreparedStatement ps =
                    con.prepareStatement(query);

            ps.setInt(1, id);

            ps.setString(2, name);

            ps.executeUpdate();

            System.out.println("Student Inserted" );
            con.close();
        }

        catch(Exception e) {
            System.out.println(e);
        }
    }
    public void updateStudent(
            int id,
            String newName
    ) {
        try {
            Connection con =
                    DriverManager.getConnection(url,username,password);

            String query = "UPDATE students SET name=? WHERE id=?";

            PreparedStatement ps = con.prepareStatement(query);
            ps.setString(1, newName);
            ps.setInt(2, id);
            ps.executeUpdate();
            System.out.println("Student Updated");
            con.close();
        }
        catch(Exception e) {
            System.out.println(e);
        }
    }
}