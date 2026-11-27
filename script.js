function changeAct() {
  var act = document.getElementById("act").value;
  var desc = document.getElementById("description");

  if (act == "hindu") {
    desc.innerHTML = "Hindu Marriage Act: Registered after wedding rituals. Timeline: 2 to 4 working days (No 30-day notice needed).";
  } else {
    desc.innerHTML = "Special Marriage Act / Court Marriage: 30 days mandatory public notice period required. Overall timeline: 30 to 45 days.";
  }
}
function countItems() {
  var docs = document.getElementsByClassName("document");
  var count = 0;

  for (var i = 0; i < docs.length; i++) {
    if (docs[i].checked == true) {
      count = count + 1;
    }
  }

  var total = docs.length;
  var percent = (count / total) * 100;

  document.getElementById("count").innerHTML = count + " of " + total + " items checked";
  document.getElementById("progress").style.width = percent + "%";
}
function showPlan() {
  var date = document.getElementById("date").value;
  var time = document.getElementById("time").value;
  var plan = document.getElementById("plan");

  if (date == "") {
    plan.innerHTML = "Please choose a date to see your visit plan.";
  } else {
    plan.innerHTML = "Planned visit: " + date + " at " + time + " (Morning Verification Slot).";
  }
}

function changeFee() {
  var urgent = document.getElementById("urgent").checked;

  if (urgent == true) {
    document.getElementById("fee").innerHTML = "1,000";
  } else {
    document.getElementById("fee").innerHTML = "150";
  }
}
