import fr.ransomwatch.services.DetectionRegle;
import java.time.Instant;
public class RuleCheck {
 public static void main(String[] args) {
 var r=new DetectionRegle("bait"); var t=Instant.EPOCH;
 assert r.observer("one",t).isEmpty();
 assert r.observer("bait",t).orElseThrow().niveau().name().equals("ELEVEE");
 for(String x:new String[]{"one","two","three","four"}) assert r.observer(x,t).isEmpty();
 assert r.observer("five",t.plusSeconds(60)).orElseThrow().fichiers().size()==6;
 assert r.observer("six",t.plusSeconds(61)).isEmpty();
 assert r.observer("bait",t.plusSeconds(62)).orElseThrow().niveau().name().equals("ELEVEE");
 System.out.println("PASS: ordinary edit, bait, repeat, threshold at 60s, expiration, rearm");
 }
}
