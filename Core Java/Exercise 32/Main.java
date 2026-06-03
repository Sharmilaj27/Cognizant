public class Main {

    public static void main(String[] args) {

        StudentDAO dao = new StudentDAO();

        dao.insertStudent(101, "Sharmila");
        dao.updateStudent(101, "Sharmila J");
    }
}