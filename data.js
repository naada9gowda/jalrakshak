// Example reports written for this prototype (synthetic, not real complaints).
const TRAIN = {
"Contaminated water": `tap water is brown and muddy
water has a bad smell since morning
yellow colour water coming from the tap
water looks cloudy with particles in it
our borewell water tastes salty and strange
there are worms in the drinking water
drinking water is dirty and has black dust
water from the public tank smells rotten
rusty red water from hand pump
water is greenish with algae
oily layer floating on the water
strong chemical smell in tap water
factory waste has polluted our well
the overhead tank water is filthy
water has bitter taste and foul odour
muddy water after rain in our street
insects found inside the water supply
water turned white and milky with bad taste`,
"Sewage mixing": `sewage is mixing with drinking water pipe
drain water entering the water line
toilet waste smell in tap water because drain is broken
gutter water is flowing into our well
open drain overflowing near the hand pump
sewer line burst next to water pipeline
septic tank leaking into borewell
drainage water coming through the tap
manhole overflow reaching the water tank
dirty drain water mixed in supply
sewage flooding around public tap
the drain and water pipe are joined and leaking waste
latrine pit is very close to the drinking well
stormwater and sewage entered the sump
black sewage water coming from kitchen tap
overflowing gutter near school water tank
drainage pipe cracked and mixing with supply
waste water from drain goes into the lake we drink from`,
"Illness reported": `many children have diarrhoea after drinking tap water
people are vomiting in our area due to water
three family members have stomach pain and loose motion
cholera cases suspected in the village
typhoid spreading after drinking well water
students fell sick after drinking school water
skin rashes after bathing in this water
elderly people admitted to hospital with water borne disease
fever and dysentery in many houses
jaundice cases increasing in our street
my baby is ill after drinking the water
several neighbours have stomach infection
doctor said the illness is from contaminated water
people feel nausea after drinking water
outbreak of loose motions in the colony
kids have vomiting and fever since we got this water
itching and skin allergy from tank water
hepatitis patients found near the public well`,
"Pipe leak or damage": `water pipe is broken and leaking on the road
huge leakage in main pipeline
clean water being wasted from a cracked pipe
public tap is damaged and water keeps flowing
valve is broken near the bus stand
pipeline burst and road is flooded with clean water
overhead tank is leaking from the side
hand pump handle is broken
motor of the borewell is not repaired and pipe is damaged
joint of the pipe is dripping all day
tap is missing and water is wasting
water meter pipe cracked
road work damaged our water pipeline
continuous leak from the supply line near temple
tank overflows every day and water is wasted
rusted pipe has holes and leaks
broken tap at the government school
underground pipe leakage making the ground wet`,
"No water supply": `no water supply for three days
taps are completely dry in our area
we have not received water since last week
borewell has dried up
water comes only once in ten days
no drinking water in the school
tanker has not arrived this week
very low pressure and water does not reach our house
supply stopped without any notice
village is facing severe water shortage
we walk two kilometres to fetch water
public hand pump gives no water
water supply timing reduced to ten minutes
our colony has no water connection
the well is empty in summer
no water in the hostel since yesterday
people are buying water because supply is cut
pipeline supply has not come for many days`
};

// Held-out reports: never used for training, only for measuring accuracy.
const TEST = [
["the water in our tap is dark brown today","Contaminated water"],
["bad odour and dirty colour in drinking water","Contaminated water"],
["well water has become polluted by factory","Contaminated water"],
["small worms seen in the tank water","Contaminated water"],
["water tastes like chemicals","Contaminated water"],
["something is floating in our water and it stinks","Contaminated water"],
["drain is leaking into the drinking water line","Sewage mixing"],
["sewage water coming out of our tap","Sewage mixing"],
["gutter overflow has entered the well","Sewage mixing"],
["toilet pit leaking near our borewell","Sewage mixing"],
["sewer burst beside the public tap","Sewage mixing"],
["waste from the manhole is going into the sump","Sewage mixing"],
["children in our lane are vomiting after drinking water","Illness reported"],
["many people have typhoid this month","Illness reported"],
["my grandmother got diarrhoea from tap water","Illness reported"],
["rashes and itching after using the water","Illness reported"],
["hospital says several jaundice patients from our area","Illness reported"],
["students have stomach pain after drinking from the tank","Illness reported"],
["pipeline is cracked and water is flowing on the street","Pipe leak or damage"],
["the public tap is broken","Pipe leak or damage"],
["heavy leak near the main valve","Pipe leak or damage"],
["tank is overflowing and wasting clean water","Pipe leak or damage"],
["hand pump is damaged and needs repair","Pipe leak or damage"],
["water wasting from a hole in the pipe","Pipe leak or damage"],
["we did not get water for five days","No water supply"],
["all taps are dry since monday","No water supply"],
["severe shortage, tanker not coming","No water supply"],
["borewell is dry and there is no supply","No water supply"],
["water pressure is too low to fill a bucket","No water supply"],
["our hostel has no water","No water supply"]
];
if (typeof module !== "undefined") module.exports = { TRAIN, TEST };
